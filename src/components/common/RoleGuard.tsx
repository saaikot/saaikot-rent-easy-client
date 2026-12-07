// src/components/common/RoleGuard.tsx
"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import toast from "react-hot-toast";

// Define a type for the user with custom fields
interface CustomUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function RoleGuard({ roles, children }: { roles: string[], children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isPending) return;
    
    if (!session?.user) {
      router.replace(`/login?next=${pathname}`);
    } else {
      // Cast the session user to our CustomUser type
      const user = session.user as unknown as CustomUser;
      
      if (roles && !roles.includes(user.role)) {
        toast.error("Access Denied");
        router.replace("/dashboard");
      }
    }
  }, [isPending, session, roles, router, pathname]);

  if (isPending || !session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return <>{children}</>;
}