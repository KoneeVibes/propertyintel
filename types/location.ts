import { ApiResponse } from "./api";

export interface Location {
  state: string;
  lga: string;
  city: string;
  rate: number;
}


export type LocationResponse = ApiResponse<Location[]>;
