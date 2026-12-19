"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

type CartItem = {
  productId: string;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  cartCount: number;
  loading: boolean;
  refreshCart: () => Promise<void>;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export function CartProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const user = session?.user;

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCart([]);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/cart`, {
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to load cart");
      }

      const result = await response.json();
      const data = result?.data ?? result?.cart ?? result;

      const items = Array.isArray(data)
        ? data
        : (data?.items ?? data?.products ?? []);

      setCart(Array.isArray(items) ? items : []);
    } catch {
      setCart([]);
      // toast.error("Unable to load cart.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      void refreshCart();
    }, 0);

    return () => clearTimeout(timeout);
  }, [refreshCart]);

  const cartCount = cart.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0,
  );

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, cartCount, loading, refreshCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
