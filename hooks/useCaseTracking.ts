import { useQuery } from "@tanstack/react-query";
import { trackCase } from "@/services/tracking.service";

export function useCaseTracking(trackingId?: string) {
  return useQuery({
    queryKey: ["case-tracking", trackingId],
    queryFn: () => trackCase(trackingId!),
    enabled: !!trackingId,
    refetchInterval: (query) =>
      query.state.data?.status === "submitted" ? 3000 : false,
  });
}