import React, { useState, useEffect } from 'react';
import { Welcome } from '@/components/Welcome';
import { MenuDisplay } from '@/components/MenuDisplay';
import { OrderReview } from '@/components/OrderReview';
import { OrderStatus } from '@/components/OrderStatus';
import { useOrderStore } from '@/store/useOrderStore';
import { menuApi, orderApi } from '@/services/api';
import { MenuItem } from '@/types';
import { useToast } from '@/hooks/use-toast';

type Screen = 'welcome' | 'menu' | 'review' | 'status';

// Mock menu data with prices - matching backend expected item IDs
const mockMenuData: MenuItem[] = [
  {
    id: 'margherita_pizza',
    name: 'margherita_pizza',
    description: 'Classic Italian pizza with fresh mozzarella, tomato sauce, and basil',
    price: 12.99,
    category: 'Pizza',
    available: true,
  },
  {
    id: 'caesar_salad',
    name: 'caesar_salad',
    description: 'Crisp romaine lettuce with parmesan, croutons, and Caesar dressing',
    price: 8.50,
    category: 'Salads',
    available: true,
  },
  {
    id: 'spaghetti',
    name: 'spaghetti',
    description: 'Traditional spaghetti with rich Bolognese meat sauce',
    price: 14.99,
    category: 'Pasta',
    available: true,
  },
  {
    id: 'tomato soup',
    name: 'tomato soup',
    description: 'Creamy tomato soup served with crusty bread',
    price: 6.99,
    category: 'Soups',
    available: true,
  },
];

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [menuItems, setMenuItems] = useState<MenuItem[]>(mockMenuData);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const { orderItems, tableNumber, setOrderId } = useOrderStore();
  const { toast } = useToast();

  const fetchMenu = async () => {
    setLoadingMenu(true);
    try {
      // Add a 2-3 second delay to simulate loading
      const [apiMenuNames] = await Promise.all([
        menuApi.getMenu(),
        new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 2000)) // 2-3 seconds
      ]);
      
      // Create menu items by combining API names with mock data
      const formattedItems = apiMenuNames.map(apiName => {
        // Find matching mock data by name
        const mockItem = mockMenuData.find(item => item.name === apiName);
        
        if (mockItem) {
          // Use mock data but ensure the name matches the API
          return {
            ...mockItem,
            name: apiName, // Use the exact API name
          };
        } else {
          // Fallback for new items not in mock data
          return {
            id: apiName,
            name: apiName,
            description: 'Delicious dish made with fresh ingredients',
            price: Math.random() * 15 + 5, // Random price between $5-20
            category: 'Main',
            available: true,
          };
        }
      });
      
      setMenuItems(formattedItems);
    } catch (error) {
      console.log('Using mock menu data');
      // Keep using mock data on error
    } finally {
      setLoadingMenu(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!tableNumber || orderItems.length === 0) return;

    try {
      // Convert order items to the format expected by the backend
      const items: string[] = [];
      orderItems.forEach(item => {
        // Add the item ID multiple times based on quantity
        for (let i = 0; i < item.quantity; i++) {
          items.push(item.menuItem.id);
        }
      });

      const order = {
        items: items,
        table: tableNumber,
      };

      const response = await orderApi.createOrder(order);
      setOrderId(response.order_id);
      setCurrentScreen('status');
      
      toast({
        title: "Order placed successfully!",
        description: `Order #${response.order_id} has been sent to the kitchen`,
      });
    } catch (error) {
      console.error('Error placing order:', error);
      // For demo, still proceed to status screen with a mock order ID
      const mockOrderId = `ORD${Date.now().toString().slice(-6)}`;
      setOrderId(mockOrderId);
      setCurrentScreen('status');
      
      toast({
        title: "Order placed (Demo Mode)",
        description: "API unavailable - showing demo order tracking",
        variant: "default",
      });
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <Welcome onStart={() => {
          fetchMenu();
          setCurrentScreen('menu');
        }} />;
      
      case 'menu':
        return (
          <MenuDisplay
            items={menuItems}
            loading={loadingMenu}
            onReviewOrder={() => setCurrentScreen('review')}
          />
        );
      
      case 'review':
        return (
          <OrderReview
            onBack={() => setCurrentScreen('menu')}
            onPlaceOrder={handlePlaceOrder}
          />
        );
      
      case 'status':
        return (
          <OrderStatus
            onNewOrder={() => setCurrentScreen('menu')}
            onFinish={() => setCurrentScreen('welcome')}
          />
        );
      
      default:
        return <Welcome onStart={() => setCurrentScreen('menu')} />;
    }
  };

  return renderScreen();
};

export default Index;
