import React from 'react';
import { Link } from 'wouter';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Cart() {
  const { items, updateQty, removeFromCart, total, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-serif font-bold mb-4">Your bag is empty</h1>
        <p className="text-muted-foreground mb-8">Ready to start your glow up? Discover our curated collection of lifestyle essentials.</p>
        <Link href="/shop">
          <Button size="lg" className="w-full">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-16 max-w-6xl">
      <h1 className="text-3xl md:text-4xl font-serif font-bold mb-10">Your Bag ({itemCount})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-6 p-4 rounded-xl border bg-card">
              <Link href={item.id.startsWith('bundle-') ? '/build-kit' : `/product/${item.id}`} className="shrink-0">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-muted rounded-lg overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
              </Link>
              
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-lg line-clamp-1">
                      <Link href={item.id.startsWith('bundle-') ? '/build-kit' : `/product/${item.id}`}>
                        {item.name}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 capitalize">{item.category}</p>
                  </div>
                  <p className="font-medium text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center border rounded-md h-9">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 rounded-none"
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <div className="w-10 text-center text-sm font-medium">{item.quantity}</div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 rounded-none"
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" /> Remove
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border rounded-2xl p-6 md:p-8 sticky top-24">
            <h2 className="text-xl font-serif font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{total > 50 ? 'Free' : '$5.00'}</span>
              </div>
            </div>
            
            <Separator className="my-6" />
            
            <div className="flex justify-between items-center mb-8">
              <span className="font-bold text-lg">Total</span>
              <span className="font-bold text-xl">${(total + (total > 50 ? 0 : 5)).toFixed(2)}</span>
            </div>
            
            <Link href="/checkout">
              <Button size="lg" className="w-full h-12 text-base">
                Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            
            <p className="text-xs text-center text-muted-foreground mt-4">
              Taxes and discount codes calculated at checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
