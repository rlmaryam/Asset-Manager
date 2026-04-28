import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { products, Product, Category } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Check } from 'lucide-react';

export default function BuildKit() {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  
  const [selectedItems, setSelectedItems] = useState<Record<Category, Product | null>>({
    'study': null,
    'self-care': null,
    'fitness': null,
    'confidence': null
  });

  const categories: Category[] = ['study', 'self-care', 'fitness', 'confidence'];

  const selectItem = (category: Category, product: Product) => {
    setSelectedItems(prev => ({
      ...prev,
      [category]: product
    }));
  };

  const isComplete = categories.every(cat => selectedItems[cat] !== null);
  
  const subtotal = Object.values(selectedItems).reduce((sum, item) => sum + (item?.price || 0), 0);
  const discount = isComplete ? subtotal * 0.15 : 0; // 15% discount for full kit
  const total = subtotal - discount;

  const handleAddBundle = () => {
    if (!isComplete) return;

    // Create a virtual bundle product
    const bundleProduct: Product = {
      id: `bundle-${Date.now()}`,
      name: 'Custom Glow Up Kit',
      price: total,
      category: 'confidence', // default
      image: '/images/hero.png', // generic kit image
      description: `A custom curated kit containing: ${Object.values(selectedItems).map(i => i?.name).join(', ')}`
    };

    addToCart(bundleProduct, 1);
    toast({
      title: "Kit Complete!",
      description: "Your custom Glow Up Kit has been added to your bag.",
    });
    setLocation('/cart');
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-16 max-w-7xl">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">Build Your Glow Kit</h1>
        <p className="text-lg text-muted-foreground">
          Select one item from each category to create your perfect personalized kit. 
          Complete the bundle for a 15% discount.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        {/* Selection Area */}
        <div className="xl:col-span-2 space-y-12">
          {categories.map((category) => {
            const categoryProducts = products.filter(p => p.category === category);
            
            return (
              <div key={category} className="space-y-6">
                <div className="flex items-center gap-4 border-b pb-4">
                  <span className={`flex items-center justify-center w-8 h-8 rounded-full font-bold ${selectedItems[category] ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    {selectedItems[category] ? <Check className="w-5 h-5" /> : categories.indexOf(category) + 1}
                  </span>
                  <h2 className="text-2xl font-serif font-bold capitalize">{category}</h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryProducts.map((product) => {
                    const isSelected = selectedItems[category]?.id === product.id;
                    
                    return (
                      <div 
                        key={product.id}
                        onClick={() => selectItem(category, product)}
                        className={`cursor-pointer rounded-xl border-2 transition-all p-3 flex gap-4 items-center ${isSelected ? 'border-primary bg-primary/5' : 'border-transparent bg-card hover:border-border'}`}
                      >
                        <div className="w-20 h-20 shrink-0 rounded-md overflow-hidden bg-muted">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm line-clamp-2 mb-1">{product.name}</h3>
                          <p className="text-muted-foreground text-sm">${product.price.toFixed(2)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Sidebar */}
        <div className="xl:col-span-1">
          <div className="bg-card border rounded-2xl p-6 md:p-8 sticky top-24">
            <h2 className="text-xl font-serif font-bold mb-6">Your Custom Kit</h2>
            
            <div className="space-y-4 mb-6 min-h-[200px]">
              {categories.map((category) => {
                const item = selectedItems[category];
                return (
                  <div key={category} className="flex justify-between items-center py-2 border-b last:border-0">
                    <div>
                      <span className="text-xs uppercase tracking-wider font-semibold text-primary block mb-1">{category}</span>
                      {item ? (
                        <span className="font-medium text-sm">{item.name}</span>
                      ) : (
                        <span className="text-sm text-muted-foreground italic">Pending selection...</span>
                      )}
                    </div>
                    {item && <span className="font-medium">${item.price.toFixed(2)}</span>}
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 pt-6 border-t">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-primary font-medium">Bundle Discount (15%)</span>
                <span className="text-primary">-${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t">
                <span className="font-bold">Total</span>
                <span className="font-bold text-xl">${total.toFixed(2)}</span>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full mt-8 h-12 text-base" 
              disabled={!isComplete}
              onClick={handleAddBundle}
            >
              {isComplete ? 'Add Bundle to Cart' : 'Complete all sections'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
