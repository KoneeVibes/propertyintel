"use client";

import { useState } from "react";
import { useEffect } from "react";
import { SearchStepper } from "./SeachStepper";
import { StepParticulars } from "./StepParticulars";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { searchSchema, SearchValues } from "@/schemas/search";
import { StepCost } from "./StepCost";
import { Case } from "@/types/case";
import { useCase } from "@/hooks/useCase";
import { StepConfirmation } from "./StepConfirmation";
import { Loader2 } from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";

const steps = [
  {
    id: 1,
    title: "Particulars",
    description: "Tell us about the property",
  },
  { id: 2, title: "Cost Breakdown & Payment", description: "" },
  { id: 3, title: "Confirmation & Tracking", description: "" },
];

export function SearchFlow() {
  const [step, setStep] = useState(1);
  const [caseInfo, setCaseInfo] = useState<Case | null>(null);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [restored, setRestored] = useState(false);
  const { mutateAsync, isPending } = useCase();
  const leaveTimer = useRef<number | undefined>(undefined);

  const methods = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    mode: "onTouched",
    defaultValues: {
      applicantName: "",
      email: "",
      phone: "",
      state: "",
      lga: "",
      city: "",
      address: "",
      propertyType: undefined,
      titleClaims: [],
      purposeInquiry: [],
      createAccount: false,
      surveyPlan: [],
      titleDocument: [],
    },
  });

  useEffect(() => {
    try {
      const [nav] = performance.getEntriesByType(
        "navigation",
      ) as PerformanceNavigationTiming[];
      const saved = sessionStorage.getItem("search-flow");

      if (saved && nav?.type === "reload") {
        const { step: s, caseInfo: c, submitted: sub } = JSON.parse(saved);
        if (c?.invoiceId && s >= 2) {
         
          setCaseInfo(c);
          setStep(s);
          setSubmitted(sub ?? null);
        }
      } else {
        sessionStorage.removeItem("search-flow");
      }
    } catch {
      sessionStorage.removeItem("search-flow");
    }
    setRestored(true);
  }, []);

  useEffect(() => () => sessionStorage.removeItem("search-flow"), []);

  useEffect(() => {
    if (!restored || !caseInfo) return;
    sessionStorage.setItem(
      "search-flow",
      JSON.stringify({ step, caseInfo, submitted }),
    );
  }, [step, caseInfo, submitted, restored]);

  useEffect(() => {
    window.clearTimeout(leaveTimer.current);

    return () => {
      leaveTimer.current = window.setTimeout(() => {
        sessionStorage.removeItem("search-flow");
        methods.reset();
        setStep(1);
        setCaseInfo(null);
        setSubmitted(null);
      }, 0);
    };
  }, [methods]);

  const snapshot = (v: SearchValues) =>
    JSON.stringify({
      ...v,
      surveyPlan: v.surveyPlan?.map((f) => [f.name, f.size]),
      titleDocument: v.titleDocument?.map((f) => [f.name, f.size]),
    });

  const next = async () => {
    if (step === 1) {
      const valid = await methods.trigger();
      if (!valid) {
       
        return;
      }

      const values = methods.getValues();
      const snap = snapshot(values);

      if (caseInfo && snap == submitted) {
        setStep(2);
        return;
      }

      try {
        const result = await mutateAsync(methods.getValues());
        setCaseInfo(result);
        setSubmitted(snap);
        setStep(2);
      } catch (err) {
      }
      return;
    }
    setStep((s) => s + 1);
  };

  if (!restored) {
    return (
      <div className="grid min-h-[70vh] place-items-center">
        <Loader2 className="size-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <div className="grid lg:grid-cols-[394px_1fr]">
        <SearchStepper steps={steps} current={step} />
        <div className="min-w-0">
          {step === 1 && <StepParticulars onNext={next} loading={isPending} />}
          {step === 2 && (
            <StepCost
              invoiceId={caseInfo?.invoiceId}
              onEdit={() => setStep(1)}
              onPaid={() => setStep(3)}
            />
          )}
          {step === 3 && (
            <StepConfirmation
              trackingId={caseInfo?.trackingId ?? ""}
              email={methods.getValues("email")}
            />
          )}
        </div>
      </div>
    </FormProvider>
  );
}
