"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { user, isHydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isHydrated) return;
    router.replace(user ? "/dashboard" : "/login");
  }, [user, isHydrated, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <Loader2 className="h-8 w-8 animate-spin text-[#4c1d95]" aria-hidden />
      <p className="mt-3 text-sm text-gray-500">Loading…</p>
    </div>
  );
}
