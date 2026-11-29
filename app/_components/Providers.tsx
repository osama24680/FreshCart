"use client";

import { SessionProvider } from "next-auth/react";
import { CompareProvider } from "./Compare/CompareContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CompareProvider>{children}</CompareProvider>
    </SessionProvider>
  );
}
