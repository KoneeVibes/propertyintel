import { getLocations } from "@/services/location.service";
import { useQuery } from "@tanstack/react-query";

export function useLocation() {
  return useQuery({
    queryKey: ["location"],
    queryFn: getLocations,
  });
}
