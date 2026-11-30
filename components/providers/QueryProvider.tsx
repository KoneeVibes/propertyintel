"use client";

import { useState, ReactNode } from "react";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error";


export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error, query) => {
            toast.error(getErrorMessage(error), {
              id: String(query.queryKey[0])
            })
          }
        }),
        mutationCache: new MutationCache({
          onError: (error) => toast.error(getErrorMessage(error))
        }),
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}