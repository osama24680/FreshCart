"use client";
import { createContext, useCallback, useContext, useState } from "react";
import { getCartItems } from "@/services/actions/cart.actions";

// Only what the drawer shows from GET /cart
export interface IDrawerCartItem {
  _id: string;
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
}

export interface IDrawerCart {
  items: IDrawerCartItem[];
  total: number;
}

interface ICartDrawerContext {
  isOpen: boolean;
  cart: IDrawerCart | null; // null = still loading
  justAddedId?: string; // the product that opened the drawer, to highlight it
  open: (justAddedId?: string) => void;
  close: () => void;
  reload: () => Promise<void>;
}

const CartDrawerContext = createContext<ICartDrawerContext | null>(null);

async function loadCart(): Promise<IDrawerCart> {
  const result = await getCartItems();
  if (!result.ok) return { items: [], total: 0 };
  return {
    items: result.data.data?.products ?? [],
    total: result.data.data?.totalCartPrice ?? 0,
  };
}

export function CartDrawerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState<IDrawerCart | null>(null);
  const [justAddedId, setJustAddedId] = useState<string>();

  async function reload() {
    setCart(await loadCart());
  }

  function open(addedId?: string) {
    setJustAddedId(addedId);
    setIsOpen(true);
    // Keep the old list on screen while the fresh one loads (no flash)
    reload();
  }

  // Same function every render: the drawer's effect depends on it
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <CartDrawerContext.Provider
      value={{ isOpen, cart, justAddedId, open, close, reload }}
    >
      {children}
    </CartDrawerContext.Provider>
  );
}

export function useCartDrawer() {
  const context = useContext(CartDrawerContext);
  if (!context)
    throw new Error("useCartDrawer must be used inside CartDrawerProvider");
  return context;
}
