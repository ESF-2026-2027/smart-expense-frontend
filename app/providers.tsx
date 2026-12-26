"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { ZoneAvis } from "@/components";

/**
 * Fournisseurs communs aux écrans (P8) : TanStack Query garde les données lues dans le backend.
 * L'état d'interface (filtres, menus ouverts) ira dans les magasins Zustand de src/stores (P7).
 */
export function Providers({ children }: Readonly<{ children: ReactNode }>) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ZoneAvis />
    </QueryClientProvider>
  );
}
