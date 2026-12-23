import { api } from "@/lib/api";
import { Invoice, InvoiceResponse } from "@/types/invoice";

export async function getInvoice(invoiceId: string): Promise<Invoice> {
  const { data } = await api.get<InvoiceResponse>(`/invoice/${invoiceId}`);

  if (data.status !== "success") {
    throw new Error(data.message);
  }

  return data.data;
}