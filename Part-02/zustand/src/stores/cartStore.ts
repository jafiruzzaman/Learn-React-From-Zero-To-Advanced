import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  quantity?: number;
  totalPrice?: number;
}

interface IProductStore {
  cart: IProduct[];
  addToCart: (product: IProduct) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  updateQuantity: (id: number, quantity: number) => void;
  totalPrice: () => void;
}

export const useProductStore = create<IProductStore>()(
  persist(
    (set, get) => ({
      cart: [],
      // Add To Cart
      addToCart: (product: IProduct) => {
        const cart = get().cart;
        const exist = cart.find((p) => p.id === product.id);
        if (exist) {
          set({
            cart: cart.map((p) => {
              return p.id === product.id
                ? {
                    ...p,
                    quantity: (p.quantity || 0) + (product.quantity || 1),
                  }
                : p;
            }),
          });
        } else {
          set({ cart: [...cart, product] });
        }
      },
      // Remove From Cart
      removeFromCart: (id) => {
        set({ cart: get().cart.filter((p) => p.id !== id) });
      },
      // UPdate Quantity
      updateQuantity: (id: number, quantity: number) => {
        set({
          cart: get().cart.map((p) => (p.id === id ? { ...p, quantity } : p)),
        });
      },
      // Clear Cart
      clearCart: () => set({ cart: [] }),

      // totalPrice
      totalPrice: () =>
        get().cart.reduce((total, p) => total + p.price * (p.quantity || 1), 0),
    }),
    {
      name: "Product-Storage",
    },
  ),
);
