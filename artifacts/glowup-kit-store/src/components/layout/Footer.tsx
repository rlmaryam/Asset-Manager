import React from 'react';
import { Link } from 'wouter';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <h3 className="text-xl font-serif font-bold">GlowUp Kits</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Curated essentials to help you invest in yourself, build confidence, and create a life you love.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-foreground/80">Shop</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/shop" className="text-sm text-muted-foreground hover:text-primary transition-colors">All Products</Link>
              <Link href="/build-kit" className="text-sm text-muted-foreground hover:text-primary transition-colors">Build a Kit</Link>
              <Link href="/shop?category=study" className="text-sm text-muted-foreground hover:text-primary transition-colors">Study Kits</Link>
              <Link href="/shop?category=self-care" className="text-sm text-muted-foreground hover:text-primary transition-colors">Self-Care Kits</Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-foreground/80">Brand</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">Our Story</Link>
              <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact Us</Link>
              <span className="text-sm text-muted-foreground">FAQ</span>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-foreground/80">Stay Inspired</h4>
            <p className="text-sm text-muted-foreground">Join our newsletter for weekly tips, routines, and exclusive offers.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" />
              <Button variant="secondary">Subscribe</Button>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} GlowUp Kits. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-primary cursor-pointer transition-colors">TikTok</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Pinterest</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
