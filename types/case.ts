import { ApiResponse } from "./api";

export interface Case {
  invoiceId: string;
  trackingId: string;
}


export type CaseResponse = ApiResponse<Case>;
