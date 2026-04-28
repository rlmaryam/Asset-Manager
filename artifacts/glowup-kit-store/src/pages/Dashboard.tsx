import React from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { LogOut, Package, Heart, Settings, User } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const mockWishlist = products.slice(2, 5);
  
  const mockOrders = [
    { id: 'ORD-8492', date: 'Oct 12, 2023', total: 64.99, status: 'Delivered' },
    { id: 'ORD-7134', date: 'Sep 05, 2023', total: 112.50, status: 'Delivered' },
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-16 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 shrink-0 space-y-2">
          <div className="bg-card border rounded-2xl p-6 mb-6 text-center">
            <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-serif font-bold">JD</span>
            </div>
            <h2 className="font-bold text-lg">Jane Doe</h2>
            <p className="text-sm text-muted-foreground">Member since 2023</p>
          </div>
          
          <nav className="flex flex-col gap-1">
            <Button variant="secondary" className="justify-start">
              <User className="mr-3 h-4 w-4" /> Profile
            </Button>
            <Button variant="ghost" className="justify-start">
              <Package className="mr-3 h-4 w-4" /> Orders
            </Button>
            <Button variant="ghost" className="justify-start">
              <Heart className="mr-3 h-4 w-4" /> Wishlist
            </Button>
            <Button variant="ghost" className="justify-start">
              <Settings className="mr-3 h-4 w-4" /> Settings
            </Button>
            <div className="pt-4 mt-4 border-t">
              <Button variant="ghost" className="justify-start text-destructive hover:text-destructive hover:bg-destructive/10 w-full" onClick={() => setLocation('/')}>
                <LogOut className="mr-3 h-4 w-4" /> Sign Out
              </Button>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-12">
          {/* Recent Orders */}
          <section>
            <h2 className="text-2xl font-serif font-bold mb-6">Recent Orders</h2>
            <div className="bg-card border rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th className="px-6 py-4 font-medium">Order ID</th>
                      <th className="px-6 py-4 font-medium">Date</th>
                      <th className="px-6 py-4 font-medium">Total</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {mockOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 font-medium">{order.id}</td>
                        <td className="px-6 py-4 text-muted-foreground">{order.date}</td>
                        <td className="px-6 py-4 font-medium">${order.total.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center rounded-full bg-secondary/20 text-secondary-foreground px-2.5 py-0.5 text-xs font-medium">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Wishlist */}
          <section>
            <h2 className="text-2xl font-serif font-bold mb-6">Your Wishlist</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockWishlist.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
