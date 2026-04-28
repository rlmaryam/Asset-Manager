import React from 'react';
import { Link } from 'wouter';
import { ShoppingBag, User, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

export function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] sm:w-[350px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">Home</Link>
                <Link href="/shop" className="text-lg font-medium hover:text-primary transition-colors">Shop</Link>
                <Link href="/build-kit" className="text-lg font-medium hover:text-primary transition-colors">Build Kit</Link>
                <Link href="/blog" className="text-lg font-medium hover:text-primary transition-colors">Blog</Link>
                <Link href="/about" className="text-lg font-medium hover:text-primary transition-colors">About</Link>
              </nav>
            </SheetContent>
          </Sheet>

          <Link href="/" className="text-xl md:text-2xl font-serif font-bold text-foreground">
            GlowUp Kits
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/shop" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Shop</Link>
            <Link href="/build-kit" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Build Kit</Link>
            <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Blog</Link>
            <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden sm:inline-flex">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
