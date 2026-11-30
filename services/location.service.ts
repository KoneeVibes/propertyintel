import { api } from "@/lib/api";
import { LocationResponse, Location } from "@/types/location";

export async function getLocations(): Promise<LocationResponse> {
  const { data } = await api.get<LocationResponse>("/misc/location");
  if (data.status !== "success") {
    throw new Error(data.message);
  }

  return data.data;
}
