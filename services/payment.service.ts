import { api } from "@/lib/api";
import { PaymentResponse, PaymentInit } from "@/types/payment";

export async function initializePayment(
  invoiceId: string,
): Promise<PaymentInit> {
  const { data } = await api.post<PaymentResponse>(
    `/invoice/settle/${invoiceId}`,
  );
  if (data.status !== "success") throw new Error(data.message);
  return data.data;
}
