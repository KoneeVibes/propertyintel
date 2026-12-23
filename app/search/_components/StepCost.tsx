"use client";

import { useInvoice } from "@/hooks/useInvoice";
import { Button } from "@/components/ui/Button";
import { CostSkeleton } from "./CostSkeleton";
import { usePayment } from "@/hooks/usePayment";

type StepCostProps = {
  invoiceId?: string;
  onPaid: () => void;
  onEdit: () => void;
}

const formatNaira = (n: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);



export function StepCost({ invoiceId, onEdit, onPaid }: StepCostProps) {
  const { data: invoice, isLoading, isError, error, refetch } = useInvoice(invoiceId);
  const {mutateAsync:initPayment, isPending} = usePayment();

  const handlePay = async() => {
    if (!invoiceId) return;
    try {
     const {accessCode} = await initPayment(invoiceId);

     const {default: PaystackPop} = await import("@paystack/inline-js");

     const popup = new PaystackPop();

     popup.resumeTransaction(accessCode, {
      onSuccess: () => {
       onPaid();
      }
     })
    } catch(err) {
      console.error(err);
    } 
  }
  return (
    <div className="flex flex-col gap-10 px-6 py-9 lg:px-16 lg:py-19">
     <div>
        <p className="font-extraBold text-[#464646] uppercase">Cost Breakdown & Payment</p>
        <p className="font-semibold text-small">Review the service fees and cost breakdown & complete your payment</p>

        <div className="border border-b border-[#D8DFD4] my-4" />

        <h3 className="text-black text-h3 font-bold">What this search costs </h3>

        <p className="font-semibold text-small">Priced from what you entered. Nothing is charged until you approve it.</p>
     </div>

      <div>
        <p className="mb-3 text-small font-bold text-[#050B10]">Cost breakdown</p>

        {isLoading || !invoiceId ? (
          <CostSkeleton />
        ) : isError ? (
          <div className="rounded-2xl bg-[#F7F7F7] p-8">
            <p className="text-sm text-red-500">{error.message}</p>
            <Button
              type="button"
              onClick={() => refetch()}
              className="mt-3 cursor-pointer text-sm font-semibold underline"
            >
              Try again
            </Button>
          </div>
        ) : invoice ? (
          <div className="rounded-2xl bg-[#F7F7F7] px-8 py-4">
            {invoice.items.map((item) => (
              <div
                key={item.name}
                className="flex items-start justify-between border-b border-[#E6E6E6] py-6"
              >
                <div>
                  <p className="font-bold text-[#4B5251] text-small">{item.name}</p>
                  <p className="text-[11px] text-[#6A6A6A]">{item.description}</p>
                </div>
                <p className="font-bold text-small text-[#4B5251]">
                  {formatNaira(item.unitPrice * item.quantity)}
                </p>
              </div>
            ))}


            <div className="flex items-center justify-between py-6">
              <p className="font-bold text-[#4B5251]">Total Due</p>
              <p className="text-2xl font-extrabold text-[#4B5251]">
                {formatNaira(invoice.totalPayable)}
              </p>
            </div>
          </div>
        ) : null}
      </div>


      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
        <Button onClick={onEdit} className="w-full border border-[#DADADA] text-[#414141] py-6 sm:flex-1 sm:py-8 uppercase" variant="outline">Edit</Button>
        <Button onClick={handlePay} disabled={isPending || !invoice} className="py-6 sm:flex-1 sm:py-8"> {invoice ? `Pay ${formatNaira(invoice.totalPayable)}` : "Pay"}</Button>
      </div>
    </div>
  );
}