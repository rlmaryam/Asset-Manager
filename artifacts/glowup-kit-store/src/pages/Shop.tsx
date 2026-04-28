import React, { useState, useMemo } from 'react';
import { useSearch } from 'wouter';
import { products, Category } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Shop() {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const initialCategory = searchParams.get('category') as Category | 'all' || 'all';
  
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>(initialCategory);
  const [sortOrder, setSortOrder] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];
    
    if (categoryFilter !== 'all') {
      result = result.filter(p => p.category === categoryFilter);
    }
    
    if (sortOrder === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [categoryFilter, sortOrder]);

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="space-y-4 mb-12 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">Shop All</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">Curated essentials for your daily routines and rituals.</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
        {/* Filters */}
        <div className="w-full flex flex-col sm:flex-row justify-between gap-4 bg-card p-4 rounded-xl border">
          <div className="flex flex-wrap gap-2">
            <Button 
              variant={categoryFilter === 'all' ? 'default' : 'ghost'} 
              onClick={() => setCategoryFilter('all')}
              className="rounded-full"
            >
              All
            </Button>
            <Button 
              variant={categoryFilter === 'study' ? 'default' : 'ghost'} 
              onClick={() => setCategoryFilter('study')}
              className="rounded-full"
            >
              Study
            </Button>
            <Button 
              variant={categoryFilter === 'self-care' ? 'default' : 'ghost'} 
              onClick={() => setCategoryFilter('self-care')}
              className="rounded-full"
            >
              Self-Care
            </Button>
            <Button 
              variant={categoryFilter === 'fitness' ? 'default' : 'ghost'} 
              onClick={() => setCategoryFilter('fitness')}
              className="rounded-full"
            >
              Fitness
            </Button>
            <Button 
              variant={categoryFilter === 'confidence' ? 'default' : 'ghost'} 
              onClick={() => setCategoryFilter('confidence')}
              className="rounded-full"
            >
              Confidence
            </Button>
          </div>
          
          <div className="w-full sm:w-[200px]">
            <Select value={sortOrder} onValueChange={(v: any) => setSortOrder(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      {/* Product Grid */}
      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredAndSortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-card rounded-2xl border border-dashed">
          <p className="text-muted-foreground text-lg">No products found in this category.</p>
          <Button variant="link" onClick={() => setCategoryFilter('all')} className="mt-4">
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
