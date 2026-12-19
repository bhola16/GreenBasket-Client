"use client";

import { authClient } from "@/lib/auth-client";
import {
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Package,
  PanelLeftClose,
  ShoppingCart,
  Store,
  UserRound,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export type DashboardRole = "user" | "customer" | "manager" | "admin";

interface DashboardSidebarProps {
  role: DashboardRole;
  open: boolean;
  onClose: () => void;
}

const customerNavigation = [
  {
    label: "Overview",
    href: "/dashboard/customer",
    icon: LayoutDashboard,
  },
  {
    label: "My Cart",
    href: "/dashboard/customer/cart",
    icon: ShoppingCart,
  },
  {
    label: "Checkout",
    href: "/dashboard/customer/checkout",
    icon: CreditCard,
  },
  {
    label: "My Orders",
    href: "/dashboard/customer/orders",
    icon: ClipboardList,
  },
  {
    label: "My Profile",
    href: "/profile",
    icon: UserRound,
  },
];

const navigation = {
  user: customerNavigation,
  customer: customerNavigation,

  manager: [
    {
      label: "Overview",
      href: "/dashboard/manager",
      icon: LayoutDashboard,
    },
    {
      label: "My Store",
      href: "/dashboard/manager/my-store",
      icon: Store,
    },
    {
      label: "Add Product",
      href: "/dashboard/manager/add-product",
      icon: Package,
    },
    {
      label: "Manage Orders",
      href: "/dashboard/manager/orders",
      icon: ClipboardList,
    },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      label: "Overview",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Store Applications",
      href: "/dashboard/admin/store-applications",
      icon: Store,
    },
    {
      label: "Store Managers",
      href: "/dashboard/admin/managers",
      icon: Users,
    },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: CreditCard,
    },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
  ],
};

export function DashboardSidebar({
  role,
  open,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const { data: session } = authClient.useSession();

  const user = session?.user;
  const links = navigation[role];

  const handleLogout = async () => {
    if (isLoggingOut) return;

    try {
      setIsLoggingOut(true);

      sessionStorage.setItem("isLoggingOut", "true");

      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message);
      }

      toast.success("Logged out successfully!");
      window.location.replace("/login");
    } catch {
      sessionStorage.removeItem("isLoggingOut");
      toast.error("Logout failed. Please try again.");
      setIsLoggingOut(false);
    }
  };

  return (
    <aside
      inert={!open}
      aria-hidden={!open}
      className={`fixed bottom-0 left-0 top-16 z-50 flex w-[240px] flex-col border-r bg-background shadow-xl transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
      {/* Sidebar Header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b px-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Workspace
          </p>

          <h2 className="mt-1 text-lg font-semibold">
            {role === "admin"
              ? "Admin Panel"
              : role === "manager"
                ? "Store Manager"
                : "Customer Panel"}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="rounded-lg p-2 hover:bg-muted">
          <PanelLeftClose className="size-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {links.map((item) => {
          const Icon = item.icon;

          const active =
            item.href === `/dashboard/${role}`
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-green-600 text-white"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}>
              <Icon className="size-5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t p-4">
        {user && (
          <>
            <div className="mb-3 flex items-center gap-3">
              <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "Profile"}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                ) : (
                  <UserRound className="size-5" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950">
              <LogOut className="size-5" />
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
          </>
        )}

        <p className="mt-3 text-center text-xs text-muted-foreground">
          GreenBasket Dashboard
        </p>
      </div>
    </aside>
  );
}
