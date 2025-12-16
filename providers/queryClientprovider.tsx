"use client";

import { ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WalletProvider } from "@/context/walletcontext";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  // ✅ QueryClient lives ONLY in client
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <WalletProvider>{children}</WalletProvider>
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
