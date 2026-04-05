"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isHydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isHydrated) return;
    if (!user) router.replace("/login");
  }, [user, isHydrated, router]);

  if (!isHydrated || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9fafb]">
        <Loader2
          className="h-8 w-8 animate-spin text-[#4c1d95]"
          aria-hidden
        />
        <p className="mt-3 text-sm text-gray-500">Loading workspace…</p>
      </div>
    );
  }

  return <>{children}</>;
}
