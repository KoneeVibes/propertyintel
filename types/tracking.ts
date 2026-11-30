import { ApiResponse } from "./api";

export interface StatusHistoryItem {
  status: string;
  changedAt: string;
  assigneeId: string | null;
  note: string;
  assigneeName: string | null;
}

export interface CaseTracking {
  trackingId: string;
  propertyAddress: string;
  status: string;
  statusHistory: StatusHistoryItem[];
  updatedAt: string;
}

export type CaseTrackingResponse = ApiResponse<CaseTracking>;