import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MenuItem } from '@/types';
import { useOrderStore } from '@/store/useOrderStore';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Import food images
import margheritaPizza from '@/assets/margherita-pizza.jpg';
import caesarSalad from '@/assets/caesar-salad.jpg';
import spaghetti from '@/assets/spaghetti.jpg';
import tomatoSoup from '@/assets/tomato-soup.jpg';

interface MenuDisplayProps {
  items: MenuItem[];
  loading?: boolean;
  onReviewOrder: () => void;
}

const imageMap: Record<string, string> = {
  margherita_pizza: margheritaPizza,
  caesar_salad: caesarSalad,
  spaghetti: spaghetti,
  'tomato soup': tomatoSoup,
};

export const MenuDisplay: React.FC<MenuDisplayProps> = ({ items, loading = false, onReviewOrder }) => {
  const { addToOrder, orderItems, getTotalItems, getTotalPrice } = useOrderStore();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { toast } = useToast();

  const handleQuantityChange = (itemId: string, change: number) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change),
    }));
  };

  const handleAddToOrder = (item: MenuItem) => {
    const quantity = quantities[item.id] || 1;
    addToOrder(item, quantity);
    setQuantities((prev) => ({ ...prev, [item.id]: 0 }));
    
    toast({
      title: "Added to order",
      description: `${quantity}x ${item.name} added to your order`,
      duration: 2000,
    });
  };

  const formatItemName = (name: string) => {
    return name
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Our Menu</h1>
            <p className="text-sm text-muted-foreground">Table {useOrderStore.getState().tableNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Order Time</p>
            <p className="text-lg font-semibold">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </header>

      {/* Loading State */}
      {loading && (
        <div className="max-w-7xl mx-auto p-6">
          <div className="flex items-center justify-center py-20">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <h2 className="text-2xl font-semibold text-foreground">Loading menu...</h2>
              <p className="text-muted-foreground">Please wait while we fetch today's menu</p>
            </div>
          </div>
        </div>
      )}

      {/* Menu Grid */}
      {!loading && (
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-200 animate-fade-in"
              >
                <div className="aspect-square relative overflow-hidden bg-muted">
                  {imageMap[item.id] && (
                    <img
                      src={imageMap[item.id]}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                  {!item.available && (
                    <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                      <Badge variant="destructive" className="text-lg">Unavailable</Badge>
                    </div>
                  )}
                </div>
                
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {formatItemName(item.name)}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.description || 'Delicious dish made with fresh ingredients'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      ${item.price.toFixed(2)}
                    </span>
                    
                    {item.available && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuantityChange(item.id, -1)}
                          disabled={!quantities[item.id]}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        
                        <span className="w-12 text-center font-semibold">
                          {quantities[item.id] || 0}
                        </span>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuantityChange(item.id, 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>

                  {item.available && (
                    <Button
                      variant="touch"
                      className="w-full"
                      onClick={() => handleAddToOrder(item)}
                      disabled={!quantities[item.id]}
                    >
                      Add to Order
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Order Summary Footer */}
      {!loading && getTotalItems() > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-xl">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <ShoppingCart className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Your Order</p>
                <p className="text-lg font-semibold">
                  {getTotalItems()} items • ${getTotalPrice().toFixed(2)}
                </p>
              </div>
            </div>
            
            <Button
              variant="touch"
              size="lg"
              onClick={onReviewOrder}
              className="min-w-[200px]"
            >
              Review Order
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};