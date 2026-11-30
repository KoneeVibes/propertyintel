import { useMutation } from "@tanstack/react-query";
import { initializePayment } from "@/services/payment.service";

export function usePayment() {
  return useMutation({ mutationFn: initializePayment });
}