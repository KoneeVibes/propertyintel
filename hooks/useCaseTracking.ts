import { useQuery } from "@tanstack/react-query";
import { trackCase } from "@/services/tracking.service";

export function useCaseTracking(
  trackingId?: string,
  options: { poll?: boolean } = {},
) {
  const { poll = true } = options;
  return useQuery({
    queryKey: ["case-tracking", trackingId],
    queryFn: () => trackCase(trackingId!),
    enabled: !!trackingId,
    refetchInterval: (query) => {
      if (!poll) return false;
      return query.state.data?.status === "submitted" ? 3000 : false;
    },
  });
}
