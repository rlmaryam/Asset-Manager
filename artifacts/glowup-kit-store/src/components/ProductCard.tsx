import React from 'react';
import { Link } from 'wouter';
import { Product } from '../data/products';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';
import { useToast } from '../hooks/use-toast';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} is waiting in your bag.`,
    });
  };

  return (
    <Link href={`/product/${product.id}`} className="group flex flex-col gap-4 rounded-xl transition-all duration-300 hover:shadow-md hover:-translate-y-1 bg-card p-4 border border-transparent hover:border-border">
      <div className="aspect-square overflow-hidden rounded-lg bg-muted relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="icon" variant="secondary" className="rounded-full shadow-sm" onClick={handleAddToCart}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="absolute bottom-2 left-2">
          <span className="inline-flex items-center rounded-full bg-background/90 px-2.5 py-0.5 text-xs font-medium text-foreground backdrop-blur-sm uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>
      <div className="space-y-1 flex-1 flex flex-col">
        <h3 className="font-medium text-base text-foreground leading-tight line-clamp-2">{product.name}</h3>
        <p className="text-muted-foreground font-medium mt-auto pt-2">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
