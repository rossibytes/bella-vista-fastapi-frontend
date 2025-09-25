import axios from 'axios';
import { ApiMenuItem, ApiOrder, Order } from '@/types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const menuApi = {
  getMenu: async (): Promise<string[]> => {
    try {
      const response = await api.get('/menu');
      return response.data.menu;
    } catch (error) {
      console.error('Error fetching menu:', error);
      throw error;
    }
  },
};

export const orderApi = {
  createOrder: async (order: Order): Promise<ApiOrder> => {
    try {
      const response = await api.post('/orders', order);
      return response.data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  getOrderStatus: async (orderId: string): Promise<ApiOrder> => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order status:', error);
      throw error;
    }
  },

  cancelOrder: async (orderId: string): Promise<void> => {
    try {
      await api.delete(`/orders/${orderId}`);
    } catch (error) {
      console.error('Error canceling order:', error);
      throw error;
    }
  },
};