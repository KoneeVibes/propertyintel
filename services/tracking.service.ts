import { api } from "@/lib/api";
import { CaseTracking, CaseTrackingResponse } from "@/types/tracking";

export async function trackCase(trackingId: string): Promise<CaseTracking> {
  const { data } = await api.get<CaseTrackingResponse>(
    `/case/track/${trackingId}`,
  );
  if (data.status !== "success") throw new Error(data.message);
  return data.data;
}
