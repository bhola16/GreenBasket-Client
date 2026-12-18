"use client";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ChevronDown, Menu, ShoppingCart, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type UserRole = "user" | "customer" | "store_manager" | "admin";

export function Navbar() {
  // UI preview only
  const isLoggedIn = false;
  const userRole: UserRole = (() => "customer")();
  const cartCount = 3;

  const isCustomer = isLoggedIn && userRole === "customer";

  const dashboardPath =
    userRole === "admin"
      ? "/dashboard/admin"
      : userRole === "store_manager"
        ? "/dashboard/store-manager"
        : "/dashboard/customer";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    ...(isLoggedIn ? [{ name: "Dashboard", href: dashboardPath }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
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

          {/* Cart - Always Visible */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative rounded-md p-2 transition-colors hover:bg-muted">
            <ShoppingCart className="size-5" />

            {isCustomer && cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-green-600 text-xs font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Authentication UI */}
          {isLoggedIn ? (
            <div className="flex items-center gap-2 rounded-full border p-1 pr-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <UserRound className="size-5 text-muted-foreground" />
              </div>

              <span className="max-w-28 truncate text-sm font-medium">
                User Name
              </span>

              <ChevronDown className="size-4 text-muted-foreground" />
            </div>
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

          {/* Cart - Always Visible */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative rounded-md p-2">
            <ShoppingCart className="size-5" />

            {isCustomer && cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-green-600 text-xs font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Menu"
            className="rounded-md p-2 transition-colors hover:bg-muted">
            <Menu className="size-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
