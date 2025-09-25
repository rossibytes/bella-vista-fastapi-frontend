import { create } from 'zustand';
import { MenuItem, OrderItem } from '@/types';

interface OrderStore {
  tableNumber: number | null;
  orderItems: OrderItem[];
  orderId: string | null;
  
  setTableNumber: (tableNumber: number) => void;
  addToOrder: (menuItem: MenuItem, quantity: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromOrder: (itemId: string) => void;
  clearOrder: () => void;
  setOrderId: (orderId: string) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  tableNumber: null,
  orderItems: [],
  orderId: null,

  setTableNumber: (tableNumber) => set({ tableNumber }),

  addToOrder: (menuItem, quantity) => {
    const existingItem = get().orderItems.find(
      (item) => item.menuItem.id === menuItem.id
    );

    if (existingItem) {
      set((state) => ({
        orderItems: state.orderItems.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      }));
    } else {
      set((state) => ({
        orderItems: [...state.orderItems, { menuItem, quantity }],
      }));
    }
  },

  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeFromOrder(itemId);
    } else {
      set((state) => ({
        orderItems: state.orderItems.map((item) =>
          item.menuItem.id === itemId
            ? { ...item, quantity }
            : item
        ),
      }));
    }
  },

  removeFromOrder: (itemId) => {
    set((state) => ({
      orderItems: state.orderItems.filter((item) => item.menuItem.id !== itemId),
    }));
  },

  clearOrder: () => {
    set({
      orderItems: [],
      orderId: null,
    });
  },

  setOrderId: (orderId) => set({ orderId }),

  getTotalItems: () => {
    return get().orderItems.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().orderItems.reduce(
      (total, item) => total + item.menuItem.price * item.quantity,
      0
    );
  },
}));