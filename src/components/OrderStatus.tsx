import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useOrderStore } from '@/store/useOrderStore';
import { orderApi } from '@/services/api';
import { ApiOrder } from '@/types';
import { CheckCircle, Clock, ChefHat, Utensils, RefreshCw, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Import food images
import margheritaPizza from '@/assets/margherita-pizza.jpg';
import caesarSalad from '@/assets/caesar-salad.jpg';
import spaghetti from '@/assets/spaghetti.jpg';
import tomatoSoup from '@/assets/tomato-soup.jpg';

interface OrderStatusProps {
  onNewOrder: () => void;
  onFinish: () => void;
}

const imageMap: Record<string, string> = {
  margherita_pizza: margheritaPizza,
  caesar_salad: caesarSalad,
  spaghetti: spaghetti,
  'tomato soup': tomatoSoup,
};

const formatItemName = (name: string) => {
  return name
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const OrderStatus: React.FC<OrderStatusProps> = ({ onNewOrder, onFinish }) => {
  const { orderId, clearOrder, tableNumber } = useOrderStore();
  const [orderStatus, setOrderStatus] = useState<ApiOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!orderId) return;

    const fetchStatus = async () => {
      try {
        setLoading(true);
        setError(null);
        const status = await orderApi.getOrderStatus(orderId);
        setOrderStatus(status);
      } catch (err) {
        setError('Failed to fetch order status');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchStatus();

    // Poll every 3 seconds
    const interval = setInterval(fetchStatus, 3000);

    return () => clearInterval(interval);
  }, [orderId]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'received':
        return <Clock className="h-6 w-6" />;
      case 'preparing':
        return <ChefHat className="h-6 w-6 animate-pulse" />;
      case 'ready':
        return <Utensils className="h-6 w-6" />;
      default:
        return <Clock className="h-6 w-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'received':
        return 'default';
      case 'preparing':
        return 'warning';
      case 'ready':
        return 'success';
      default:
        return 'default';
    }
  };

  const getProgressValue = (status: string) => {
    switch (status) {
      case 'received':
        return 33;
      case 'preparing':
        return 66;
      case 'ready':
        return 100;
      default:
        return 0;
    }
  };

  const handleNewOrder = () => {
    clearOrder();
    setCancelled(false);
    onNewOrder();
  };

  const handleFinish = () => {
    clearOrder();
    onFinish();
  };

  const handleCancelOrder = async () => {
    if (!orderId) return;

    try {
      setCancelling(true);
      await orderApi.cancelOrder(orderId);
      
      // Set cancelled state to show success message
      setCancelled(true);
      
      toast({
        title: "Order cancelled",
        description: "Your order has been successfully cancelled",
        variant: "default",
      });
    } catch (error) {
      console.error('Error cancelling order:', error);
      toast({
        title: "Error cancelling order",
        description: "Failed to cancel order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setCancelling(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-8 text-center">
          <p className="text-destructive text-lg mb-4">{error}</p>
          <Button variant="touch" onClick={() => window.location.reload()}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry
          </Button>
        </Card>
      </div>
    );
  }

  // Show cancelled state
  if (cancelled) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="max-w-2xl w-full p-8 animate-scale-in">
          {/* Cancelled Message */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center">
                <X className="h-10 w-10 text-destructive" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Order Cancelled
            </h1>
            <p className="text-muted-foreground">
              Table {tableNumber} • Order #{orderId}
            </p>
            <p className="text-lg text-muted-foreground mt-4">
              Your order has been successfully cancelled.
            </p>
          </div>

          {/* Action Buttons for Cancelled State */}
          <div className="flex gap-4 mt-8">
            <Button
              variant="touchOutline"
              size="xl"
              onClick={handleNewOrder}
              className="flex-1"
            >
              Place Another Order
            </Button>
            <Button
              variant="touch"
              size="xl"
              onClick={handleFinish}
              className="flex-1"
            >
              Finish Session
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="max-w-2xl w-full p-8 animate-scale-in">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-success" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Order Confirmed!
          </h1>
          <p className="text-muted-foreground">
            Table {tableNumber} • Order #{orderId}
          </p>
        </div>

        {/* Status Section */}
        {orderStatus && (
          <div className="space-y-6">
            {/* Current Status */}
            <div className="flex items-center justify-center gap-3">
              {getStatusIcon(orderStatus.status)}
              <Badge 
                variant={getStatusColor(orderStatus.status) as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"}
                className="text-lg px-4 py-2"
              >
                {orderStatus.status === 'received' && '✅ Order Received'}
                {orderStatus.status === 'preparing' && '🍳 Preparing Your Food'}
                {orderStatus.status === 'ready' && '🍽️ Meal on It\'s Way'}
              </Badge>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <Progress value={getProgressValue(orderStatus.status)} className="h-3" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Received</span>
                <span>Preparing</span>
                <span>Ready</span>
              </div>
            </div>

            {/* Estimated Time */}
            {orderStatus.status !== 'ready' && (
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground">Estimated time remaining</p>
                <p className="text-2xl font-bold text-primary">
                  {orderStatus.status === 'received' ? '10-15 min' : '5-10 min'}
                </p>
              </div>
            )}

            {/* Ready Notification */}
            {orderStatus.status === 'ready' && (
              <div className="text-center p-4 bg-success/10 rounded-lg animate-pulse-glow">
                <p className="text-lg font-semibold text-success">
                  Your order is ready! Your server will bring it to you now.
                </p>
              </div>
            )}

            {/* Order Details */}
            <div className="border-t pt-4">
              <p className="text-sm text-muted-foreground mb-4">Order Details</p>
              <div className="space-y-3">
                <p className="font-semibold">Table: {orderStatus.table}</p>
                
                {/* Order Items */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Items Ordered:</p>
                  <div className="space-y-2">
                    {(() => {
                      // Group items by name and count quantities
                      const itemCounts = orderStatus.items.reduce((acc, itemName) => {
                        acc[itemName] = (acc[itemName] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>);

                      return Object.entries(itemCounts).map(([itemName, quantity]) => (
                        <div key={itemName} className="flex items-center gap-3 p-2 bg-muted/30 rounded-lg">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                            {imageMap[itemName] && (
                              <img
                                src={imageMap[itemName]}
                                alt={itemName}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">
                              {formatItemName(itemName)}
                            </p>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Qty: {quantity}
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>

                {/* Ready Items */}
                {orderStatus.meal && orderStatus.meal.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-success">Ready for Service:</p>
                    <div className="space-y-2">
                      {(() => {
                        // Group ready items by name and count quantities
                        const readyItemCounts = orderStatus.meal.reduce((acc, mealName) => {
                          const itemName = mealName.replace('_plated', '');
                          acc[itemName] = (acc[itemName] || 0) + 1;
                          return acc;
                        }, {} as Record<string, number>);

                        return Object.entries(readyItemCounts).map(([itemName, quantity]) => (
                          <div key={itemName} className="flex items-center gap-3 p-2 bg-success/10 rounded-lg border border-success/20">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              {imageMap[itemName] && (
                                <img
                                  src={imageMap[itemName]}
                                  alt={itemName}
                                  className="w-full h-full object-cover"
                                />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-success">
                                {formatItemName(itemName)}
                              </p>
                              <p className="text-xs text-success/70">Ready to serve</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="text-sm text-success">
                                Qty: {quantity}
                              </div>
                              <div className="text-success">
                                <CheckCircle className="h-5 w-5" />
                              </div>
                            </div>
                          </div>
                        ));
                      })()}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && !orderStatus && (
          <div className="text-center py-8">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading order status...</p>
          </div>
        )}

        {/* Cancel Order Button - Only visible when status is 'received' */}
        {orderStatus && orderStatus.status === 'received' && (
          <div className="mt-6">
            <Button
              variant="destructive"
              size="xl"
              onClick={handleCancelOrder}
              disabled={cancelling}
              className="w-full"
            >
              <X className="mr-2 h-5 w-5" />
              {cancelling ? 'Cancelling...' : 'Cancel Order'}
            </Button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <Button
            variant="touchOutline"
            size="xl"
            onClick={handleNewOrder}
            className="flex-1"
          >
            Place Another Order
          </Button>
          <Button
            variant="touch"
            size="xl"
            onClick={handleFinish}
            className="flex-1"
          >
            Finish Session
          </Button>
        </div>
      </Card>
    </div>
  );
};