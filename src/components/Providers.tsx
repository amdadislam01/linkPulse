"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#3C096C',
            color: '#fff',
            border: '1px solid rgba(157, 78, 221, 0.2)',
          },
        }}
      />
    </SessionProvider>
  );
}
