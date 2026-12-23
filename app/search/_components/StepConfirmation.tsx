"use client";

import { Button } from "@/components/ui/Button";
import { useCaseTracking } from "@/hooks/useCaseTracking";
import { useEffect } from "react";

const STATUS_COPY: Record<string, { title: string; message: string }> = {
  submitted: {
    title: "Case submitted",
    message: "Your case has been successfully submitted",
  },  
  "payment-validated": {
    title: "Payment confirmed",
    message: "Your payment has been received and confirmed",
  },
};

function getStatusCopy(status: string, note?: string | null) {
  const known = STATUS_COPY[status];
  if (known) return known;

  return {
    title: status.replace(/[-_]/g, " "),
    message: note?.trim() || "Your case status has been updated",
  };
}

type StepConfirmationProps = {
    trackingId: string;
  email: string;
}

export function StepConfirmation({
  trackingId,
  email,
}: StepConfirmationProps) {
    const { data, isLoading, isError, error, refetch } = useCaseTracking(trackingId);


  return (
    <div className="flex flex-col gap-3 px-6 py-9 lg:px-16 lg:py-19">
      <p className="text-[11px] font-extrabold text-[#464646] uppercase">
        Start a search
      </p>

      <div className="border border-b border-[#D8DFD4] my-4" />

      <div>
        <h3 className="text-h3 text-black font-bold">Payment received</h3>

        <p className="text-meta text-[#5B6A62]">Search opened.</p>
      </div>
      <div className="bg-tint flex flex-col gap-3 p-8 rounded-xl mt-5">
        <p className="text-[#6A6A6A] text-[11px] uppercase">Tracking id</p>
        <h3 className="text-h3 text-[#12211C] font-bold">{trackingId}</h3>
        <p className="text-[#6A6A6A] text-[11px]">
          A copy of this receipt is on its way to {email ?? "your email"}. All
          updates and progress on your case will also be communicated to this
          email.
        </p>
      </div>


        <p className="mt-6 font-bold text-[#050B10] text-small">Property search flow</p>
      <div className="rounded-xl bg-[#F8F8F8] p-8">
        {isLoading ? (
          <div className="flex flex-col gap-6">
            {[0, 1].map((i) => (
              <div key={i} className="flex flex-col gap-2 border-b border-black/20 pb-6">
                <div className="h-3 w-32 animate-pulse rounded bg-[#E4E4E4]" />
                <div className="h-4 w-48 animate-pulse rounded bg-[#E4E4E4]" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div>
            <p className="text-sm text-red-500">{error.message}</p>
            <Button type="button" onClick={() => refetch()} className="mt-2 text-sm font-semibold underline">
              Try again
            </Button>
          </div>
        ) : (
          data?.statusHistory.map((h) => {
            const copy = getStatusCopy(h.status, h.note);
            return (
              <div key={h.changedAt + h.status} className="border-b border-black py-6 first:pt-0">
                <p className="text-xs text-[#6A6A6A]">{new Date(h.changedAt).toLocaleString()}</p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <p className="font-bold uppercase">{copy.title}</p>
                  <p>{copy.message}</p>
                </div>
              </div>
            );
          })
        )}

        <div className="bg-bg rounded-xl p-10 text-surface my-11 border border-[#dadada]">
          Want to track your case at your own pace? Sign up on the PropertyIntel mobile app using <span className="break-all">{email ?? "your email"}</span> to access your case and follow its progress.
        </div>

        <Button className="uppercase w-full py-7">Download mobile app</Button>
      </div>
    </div>
  );
}
