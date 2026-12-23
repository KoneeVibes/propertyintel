import { ApiResponse } from "./api";

export interface InvoiceItem {
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  caseId: string;
  items: InvoiceItem[];
  transactionAccessCode: string | null;
  transactionReference: string | null;
  currency: string;
  status: "unpaid" | "paid" | string;
  totalPayable: number;
  createdAt: string;
  updatedAt: string;
}

export type InvoiceResponse = ApiResponse<Invoice>;