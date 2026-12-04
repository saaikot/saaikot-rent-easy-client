// src/app/dashboard/admin/layout.tsx
"use client";

// Importing necessary tools and icons
import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Users, Box, ShoppingCart, User } from "lucide-react";
import { toast } from "sonner";

// A simple type for the user data
interface CustomUser {
  role: string;
}

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  
  // Get the current user session
  const { data: session, isPending } = authClient.useSession();

  // This effect checks if the user is logged in and is an admin
  useEffect(() => {
    if (!isPending && !session) {
      // If not logged in, send to login page
      router.push("/login");
    } else if (!isPending && session) {
      // Check if the user is an admin
      const userRole = (session.user as CustomUser).role;
      if (userRole !== "admin") {
        toast.error("Access denied. You are not an admin.");
        router.push("/dashboard/my-rentals"); // Send back to customer dashboard
      }
    }
  }, [session, isPending, router]);

  // Show loading if session is not ready
  if (isPending || !session) return <div className="text-center py-20">Loading...</div>;

  // Links for the sidebar
  const menuItems = [
    { name: "All Users", href: "/dashboard/admin/all-users", icon: <Users className="w-5 h-5" /> },
    { name: "All Equipment", href: "/dashboard/admin/all-equipment", icon: <Box className="w-5 h-5" /> },
    { name: "All Rentals", href: "/dashboard/admin/all-rentals", icon: <ShoppingCart className="w-5 h-5" /> },
    { name: "My Profile", href: "/dashboard/admin/profile", icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      
      {/* Mobile View: Top Menu Bar */}
      <div className="md:hidden bg-white border-b overflow-x-auto flex p-2 gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
              pathname === item.href ? "bg-primary text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </div>

      {/* Desktop View: Left Sidebar */}
      <aside className="w-64 bg-white border-r hidden md:block">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-slate-800">Admin Panel</h2>
        </div>
        <nav className="mt-4 space-y-1 px-4">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                pathname === item.href ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item.icon} {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}