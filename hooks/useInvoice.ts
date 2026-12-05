import { useQuery } from "@tanstack/react-query";
import { getInvoice } from "@/services/invoice.service";

export function useInvoice(invoiceId?: string) {
  return useQuery({
    queryKey: ["invoice", invoiceId],
    queryFn: () => getInvoice(invoiceId!),
    enabled: !!invoiceId,
  });
}