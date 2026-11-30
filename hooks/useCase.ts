import { useMutation } from "@tanstack/react-query";
import { addCase } from "@/services/case.service";

export function useCase() {
  return useMutation({ mutationFn: addCase });
}
