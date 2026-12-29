"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { hasAdminSession } from "@/app/admin/admin-session";

export default function AdminAuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      let hasSession = false;
      try {
        hasSession = hasAdminSession();
      } catch {
        hasSession = false;
      }

      if (hasSession) {
        setAuthorized(true);
      } else {
        router.replace("/login?role=admin");
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [router]);

  return authorized ? children : null;
}
