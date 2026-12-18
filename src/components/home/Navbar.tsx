"use client";

import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { signOut, useSession } from "@/lib/auth-client";

type UserRole = "user" | "customer" | "store_manager" | "admin";

type AuthUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: UserRole;
};

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function getDashboardPath(role?: UserRole) {
  switch (role) {
    case "admin":
      return "/dashboard/admin";
    case "store_manager":
      return "/dashboard/store-manager";
    default:
      return "/dashboard/customer";
  }
}

function getCartCount(payload: any): number {
  const cart = payload?.data ?? payload?.cart ?? payload;

  const items = Array.isArray(cart)
    ? cart
    : (cart?.items ?? cart?.products ?? []);

  if (!Array.isArray(items)) return 0;

  return items.reduce(
    (total: number, item: any) => total + (Number(item.quantity) || 1),
    0,
  );
}

export function Navbar() {
  const router = useRouter();

  const { data: session, isPending } = useSession();

  const user = session?.user as AuthUser | undefined;
  const isLoggedIn = !!user;
  const isCustomer =
    isLoggedIn &&
    (!user.role || user.role === "customer" || user.role === "user");

  const [cartCount, setCartCount] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const dashboardPath = getDashboardPath(user?.role);

  // Fetch dynamic cart count

  const fetchCartCount = useCallback(async () => {
    if (!isCustomer) {
      setCartCount(0);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/cart`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Cart fetching failed");
      }

      const result = await response.json();
      setCartCount(getCartCount(result));
    } catch {
      setCartCount(0);
      toast.error("Unable to fetch cart. Please try again.");
    }
  }, [isCustomer]);

  useEffect(() => {
    fetchCartCount();
  }, [fetchCartCount]);

  // Refresh cart count when the user returns to the page
  useEffect(() => {
    window.addEventListener("focus", fetchCartCount);

    return () => {
      window.removeEventListener("focus", fetchCartCount);
    };
  }, [fetchCartCount]);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await signOut();

      setCartCount(0);
      setMobileOpen(false);

      toast.success("Logged out successfully.");

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const closeMobileMenu = () => setMobileOpen(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    ...(isLoggedIn ? [{ name: "Dashboard", href: dashboardPath }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          onClick={closeMobileMenu}>
          <Image
            src="/images/greenbasket.png"
            alt="GreenBasket Logo"
            width={42}
            height={42}
            priority
            className="size-10 object-contain"
          />

          <span className="text-xl font-bold tracking-tight text-green-600 sm:text-2xl">
            GreenBasket
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-green-600">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggle />

          {/* Cart */}
          <Link
            href="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative rounded-md p-2 transition-colors hover:bg-muted">
            <ShoppingCart className="size-5" />

            {isCustomer && cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-green-600 px-1 text-xs font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Authentication */}
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
          ) : isLoggedIn ? (
            <details className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border p-1 pr-3 transition-colors hover:bg-muted [&::-webkit-details-marker]:hidden">
                <div className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "Profile"}
                      width={32}
                      height={32}
                      className="size-full object-cover"
                    />
                  ) : (
                    <UserRound className="size-5" />
                  )}
                </div>

                <span className="max-w-28 truncate text-sm font-medium">
                  {user.name || "My Account"}
                </span>

                <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>

              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border bg-background p-2 shadow-lg">
                <div className="border-b px-3 py-2">
                  <p className="truncate text-sm font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>

                <Link
                  href="/profile"
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted">
                  <UserRound className="size-4" />
                  My Profile
                </Link>

                <Link
                  href={dashboardPath}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted">
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950">
                  <LogOut className="size-4" />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>
            </details>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-medium transition-colors hover:text-green-600">
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />

          <Link
            href="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative rounded-md p-2">
            <ShoppingCart className="size-5" />

            {isCustomer && cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-green-600 px-1 text-xs font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 transition-colors hover:bg-muted">
            {mobileOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="rounded-md px-3 py-3 text-sm font-medium transition-colors hover:bg-muted hover:text-green-600">
                {link.name}
              </Link>
            ))}

            {!isPending && (
              <>
                {isLoggedIn ? (
                  <>
                    <div className="my-2 border-t" />

                    <div className="flex items-center gap-3 px-3 py-2">
                      <div className="flex size-9 items-center justify-center overflow-hidden rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400">
                        {user.image ? (
                          <Image
                            src={user.image}
                            alt={user.name || "Profile"}
                            width={36}
                            height={36}
                            className="size-full object-cover"
                          />
                        ) : (
                          <UserRound className="size-5" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/profile"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2 rounded-md px-3 py-3 text-sm hover:bg-muted">
                      <UserRound className="size-4" />
                      My Profile
                    </Link>

                    <button
                      type="button"
                      disabled={loggingOut}
                      onClick={handleLogout}
                      className="flex items-center gap-2 rounded-md px-3 py-3 text-left text-sm text-red-600 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950">
                      <LogOut className="size-4" />
                      {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </>
                ) : (
                  <>
                    <div className="my-2 border-t" />

                    <Link
                      href="/login"
                      onClick={closeMobileMenu}
                      className="rounded-md px-3 py-3 text-sm font-medium hover:bg-muted">
                      Login
                    </Link>

                    <Link
                      href="/register"
                      onClick={closeMobileMenu}
                      className="rounded-md bg-green-600 px-3 py-3 text-sm font-medium text-white hover:bg-green-700">
                      Register
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
