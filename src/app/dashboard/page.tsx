"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/login?callbackUrl=%2Fdashboard");
      return;
    }

    const role = (
      session.user as typeof session.user & {
        role?: string;
      }
    ).role;

    if (role === "admin") {
      router.replace("/dashboard/admin");
    } else if (role === "manager") {
      router.replace("/dashboard/store-manager");
    } else {
      router.replace("/dashboard/user");
    }
  }, [session, isPending, router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
        <p className="mt-3 text-sm text-muted-foreground">
          Redirecting to your dashboard...
        </p>
      </div>
    </div>
  );
}
