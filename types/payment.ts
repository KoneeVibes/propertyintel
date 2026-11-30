import { ApiResponse } from "./api";

export interface PaymentInit {
  accessCode: string;
  reference: string;
}

export type PaymentResponse = ApiResponse<PaymentInit>;