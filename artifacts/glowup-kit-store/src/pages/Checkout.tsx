import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle2, CreditCard } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Checkout() {
  const { total, items, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Redirect to cart if empty
  if (items.length === 0 && !showSuccess) {
    setLocation('/cart');
    return null;
  }

  const finalTotal = total + (total > 50 ? 0 : 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      clearCart();
    }, 1500);
  };

  const closeSuccess = () => {
    setShowSuccess(false);
    setLocation('/');
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-16 max-w-6xl">
      <h1 className="text-3xl md:text-4xl font-serif font-bold mb-10 text-center">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div className="bg-card border rounded-2xl p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-xl font-serif font-bold border-b pb-2">Contact Information</h2>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="hello@example.com" required />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-serif font-bold border-b pb-2">Shipping Address</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" placeholder="Jane" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" placeholder="Doe" required />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Lifestyle Ave" required />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="San Francisco" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" placeholder="CA" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP code</Label>
                  <Input id="zip" placeholder="94105" required />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-serif font-bold border-b pb-2">Payment</h2>
              <div className="p-4 border rounded-xl flex items-center justify-between bg-muted/50">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium text-sm">Demo Payment</span>
                </div>
                <span className="text-xs text-muted-foreground">No real card needed</span>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full h-14 text-lg" disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : `Place Order • $${finalTotal.toFixed(2)}`}
            </Button>
          </form>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-muted/30 border rounded-2xl p-6 md:p-8 sticky top-24">
            <h2 className="text-xl font-serif font-bold mb-6">In your bag</h2>
            
            <div className="space-y-4 max-h-[400px] overflow-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-muted border">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 mt-6 border-t">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>{total > 50 ? 'Free' : '$5.00'}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t">
                <span className="font-bold">Total</span>
                <span className="font-bold text-lg">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showSuccess} onOpenChange={closeSuccess}>
        <DialogContent className="sm:max-w-md text-center p-8">
          <div className="mx-auto w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif font-bold text-center mb-2">Order Confirmed!</DialogTitle>
            <DialogDescription className="text-center text-base">
              Your glow up is officially on the way. We'll email you a receipt and tracking info shortly.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-8">
            <Button onClick={closeSuccess} className="w-full" size="lg">Return to Home</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
