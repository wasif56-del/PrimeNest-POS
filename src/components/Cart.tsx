import { CartItem } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Minus, Plus, ShoppingCart, Trash2, CreditCard, Banknote, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { useState } from 'react';
import { Badge } from './ui/badge';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onClear: () => void;
  onComplete: (paymentMethod: string) => void;
}

export function Cart({ items, onUpdateQuantity, onClear, onComplete }: CartProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleComplete = (paymentMethod: string) => {
    onComplete(paymentMethod);
    setIsDialogOpen(false);
  };

  return (
    <Card className="sticky top-24 shadow-lg border-gray-200">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <span>Shopping Cart</span>
          </div>
          {items.length > 0 && (
            <Badge className="bg-blue-600">{totalItems}</Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-10 h-10 text-gray-300" />
            </div>
            <p className="text-gray-500 font-medium mb-1">Cart is empty</p>
            <p className="text-sm text-gray-400">Add products to get started</p>
          </div>
        ) : (
          <>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="w-16 h-16 bg-white rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="text-sm text-gray-900 font-medium line-clamp-2">{item.name}</h4>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600 flex-shrink-0"
                        onClick={() => onUpdateQuantity(item.id, 0)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-blue-600 font-semibold mb-2">${item.price.toFixed(2)}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 w-7 p-0 rounded-md"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="text-sm w-10 text-center font-medium">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 w-7 p-0 rounded-md"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-gray-900 font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900 font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (10%)</span>
                <span className="text-gray-900 font-medium">${tax.toFixed(2)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between">
                <span className="text-gray-900 font-semibold">Total</span>
                <span className="text-blue-600 font-bold text-xl">${total.toFixed(2)}</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="flex flex-col gap-2 p-4 bg-gray-50 border-t">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="w-full h-12 text-base shadow-lg hover:shadow-xl transition-shadow" 
              disabled={items.length === 0}
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Proceed to Checkout
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl">Complete Payment</DialogTitle>
              <DialogDescription className="text-lg">
                Total Amount: <span className="text-blue-600 font-bold">${total.toFixed(2)}</span>
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-6">
              <Button
                onClick={() => handleComplete('Cash')}
                variant="outline"
                className="h-24 text-lg border-2 hover:border-green-500 hover:bg-green-50 transition-all"
              >
                <Banknote className="w-8 h-8 mr-3 text-green-600" />
                <div className="text-left">
                  <p className="font-semibold">Cash Payment</p>
                  <p className="text-sm text-gray-500">Pay with physical cash</p>
                </div>
              </Button>
              <Button
                onClick={() => handleComplete('Card')}
                variant="outline"
                className="h-24 text-lg border-2 hover:border-blue-500 hover:bg-blue-50 transition-all"
              >
                <CreditCard className="w-8 h-8 mr-3 text-blue-600" />
                <div className="text-left">
                  <p className="font-semibold">Card Payment</p>
                  <p className="text-sm text-gray-500">Credit or Debit Card</p>
                </div>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={onClear} 
          disabled={items.length === 0}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear Cart
        </Button>
      </CardFooter>
    </Card>
  );
}