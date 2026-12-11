import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "../types";
import { productImages, productTitle } from "../types";
type CartState = {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addToCart: (product, quantity = 1) =>
        set((state) => {
          const id = product._id;
          if (product.stock < 1) return state;
          const found = state.items.find((item) => item.id === id);
          const image = productImages(product)[0] ?? "";
          return {
            items: found
              ? state.items.map((item) =>
                  item.id === id
                    ? {
                        ...item,
                        image,
                        stock: product.stock,
                        qty: Math.min(product.stock, item.qty + quantity),
                      }
                    : item,
                )
              : [
                  ...state.items,
                  {
                    id,
                    title: productTitle(product),
                    price: product.price,
                    image,
                    qty: Math.min(product.stock, quantity),
                    stock: product.stock,
                  },
                ],
          };
        }),
      setQty: (id, qty) =>
        set((state) => ({
          items:
            qty < 1
              ? state.items.filter((item) => item.id !== id)
              : state.items.map((item) =>
                  item.id === id
                    ? { ...item, qty: Math.min(qty, item.stock) }
                    : item,
                ),
        })),
      removeFromCart: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "ecommerce-cart",
      version: 2,
      migrate: (persistedState: unknown) => {
        const state = persistedState as {
          items?: Array<CartItem & { stock?: number }>;
        };
        return {
          items: (state.items ?? []).map((item) => ({
            ...item,
            stock: item.stock ?? item.qty,
          })),
        };
      },
    },
  ),
);
export const cartCount = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.qty, 0);
export const cartTotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.qty * item.price, 0);
