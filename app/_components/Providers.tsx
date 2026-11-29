"use client";

import { SessionProvider } from "next-auth/react";
import { CartDrawerProvider } from "./CartDrawer/CartDrawerContext";
import { CompareProvider } from "./Compare/CompareContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartDrawerProvider>
        <CompareProvider>{children}</CompareProvider>
      </CartDrawerProvider>
    </SessionProvider>
  );
}
