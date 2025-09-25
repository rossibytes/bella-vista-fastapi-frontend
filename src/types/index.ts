export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  available: boolean;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Order {
  items: string[];
  table: number;
}

export interface ApiMenuItem {
  id: string;
  name: string;
  description?: string;
  available: boolean;
}

export interface ApiOrder {
  order_id: string;
  status: 'received' | 'preparing' | 'ready';
  items: string[];
  table: number;
  meal: string[] | null;
}