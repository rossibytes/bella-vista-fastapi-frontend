import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useOrderStore } from '@/store/useOrderStore';
import { Plus, Minus, Trash2, ArrowLeft, ChefHat } from 'lucide-react';

interface OrderReviewProps {
  onBack: () => void;
  onPlaceOrder: () => void;
}

export const OrderReview: React.FC<OrderReviewProps> = ({ onBack, onPlaceOrder }) => {
  const { orderItems, updateQuantity, removeFromOrder, getTotalPrice, tableNumber } = useOrderStore();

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
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="lg"
            onClick={onBack}
            className="gap-2"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Menu
          </Button>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Table {tableNumber}</p>
            <p className="text-lg font-semibold">Review Your Order</p>
          </div>
        </div>
      </header>

      {/* Order Items */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <ChefHat className="h-6 w-6 text-primary" />
            Order Summary
          </h2>
          
          {orderItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Your order is empty</p>
              <Button
                variant="touch"
                size="lg"
                onClick={onBack}
                className="mt-4"
              >
                Add Items
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {orderItems.map((item) => (
                <div
                  key={item.menuItem.id}
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-lg animate-fade-in"
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">
                      {formatItemName(item.menuItem.name)}
                    </h3>
                    <p className="text-muted-foreground">
                      ${item.menuItem.price.toFixed(2)} each
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      
                      <span className="w-12 text-center font-semibold text-lg">
                        {item.quantity}
                      </span>
                      
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="text-right min-w-[100px]">
                      <p className="text-lg font-bold">
                        ${(item.menuItem.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => removeFromOrder(item.menuItem.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              
              {/* Total */}
              <div className="border-t pt-4 mt-6">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">Total</span>
                  <span className="text-3xl font-bold text-primary">
                    ${getTotalPrice().toFixed(2)}
                  </span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <Button
                  variant="touchOutline"
                  size="xl"
                  onClick={onBack}
                  className="flex-1"
                >
                  Add More Items
                </Button>
                <Button
                  variant="touch"
                  size="xl"
                  onClick={onPlaceOrder}
                  className="flex-1"
                >
                  Place Order
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};