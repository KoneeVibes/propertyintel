import axios from "axios";

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return "The request timed out. Please check your connection and try again.";
    }

    const msg = error.response?.data?.message;
    if (typeof msg === "string" && msg) return msg;

    if (!error.response) {
      return "Network error. Check your connection and try again.";
    }

    return "Something went wrong. Please try again.";
  }
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
}