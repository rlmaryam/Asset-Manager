import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-muted">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Aesthetic lifestyle setup" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-24 md:py-32 lg:py-48 flex flex-col items-start justify-center min-h-[80vh]">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase backdrop-blur-sm">
              Curated for you
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-[1.1]">
              Start Your <br/> Glow Up Journey
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Elevate your daily routine with thoughtfully curated kits designed to help you become your best self. Mind, body, and soul.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/shop">
                <Button size="lg" className="h-12 px-8 text-base">Shop Collection</Button>
              </Link>
              <Link href="/build-kit">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm hover:bg-background/80">
                  Build Your Kit
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 md:py-28 container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold">Find Your Focus</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Shop by category and find exactly what you need for this season of your life.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Study', desc: 'Aesthetic supplies for focus', path: '/shop?category=study', bg: 'bg-[#fdf6f5]' },
            { title: 'Self-Care', desc: 'Rituals to unwind', path: '/shop?category=self-care', bg: 'bg-[#f4f7f6]' },
            { title: 'Fitness', desc: 'Movement essentials', path: '/shop?category=fitness', bg: 'bg-[#f5f5fc]' },
            { title: 'Confidence', desc: 'Mindset & gratitude', path: '/shop?category=confidence', bg: 'bg-[#fcf5f1]' }
          ].map((cat) => (
            <Link key={cat.title} href={cat.path} className={`group block p-8 rounded-2xl ${cat.bg} border border-transparent hover:border-border transition-all duration-300 hover:-translate-y-1`}>
              <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">{cat.title}</h3>
              <p className="text-muted-foreground">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold">Trending Now</h2>
              <p className="text-muted-foreground text-lg">Our community favorites.</p>
            </div>
            <Link href="/shop" className="hidden md:inline-flex text-primary font-medium hover:underline underline-offset-4">
              View All
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/shop">
              <Button variant="outline" className="w-full">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Brand Promise */}
      <section className="py-24 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
            "Your environment dictates your energy. Surround yourself with things that inspire you to grow."
          </h2>
          <p className="text-muted-foreground text-lg">
            We believe that self-improvement shouldn't be a chore. It should be a beautiful, intentional experience.
          </p>
          <Link href="/about">
            <Button variant="link" className="text-base text-primary">Read our story &rarr;</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
