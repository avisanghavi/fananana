'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Menu, Package, Settings, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useProductStore } from '@/stores/product.store';

export default function Navigation() {
  const pathname = usePathname();
  const { filteredProducts, filters } = useProductStore();

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.productType && filters.productType !== 'all') count++;
    if (filters.inStockOnly) count++;
    if (filters.maxPrepTime) count++;
    if (filters.category) count++;
    if (filters.search) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  const navItems = [
    {
      href: '/products',
      label: 'Menu',
      icon: Menu,
      badge: filteredProducts.length > 0 ? filteredProducts.length : null,
      active: pathname.startsWith('/products')
    },
    {
      href: '/preferences',
      label: 'Preferences',
      icon: Settings,
      active: pathname === '/preferences'
    }
  ];

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl tracking-tight">Tastee</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={item.active ? 'default' : 'ghost'}
                  className={cn(
                    'relative',
                    item.active && 'bg-primary/10 text-primary hover:bg-primary/20'
                  )}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                  {item.badge && (
                    <Badge 
                      variant="secondary" 
                      className="ml-2 h-5 px-1.5 text-xs"
                    >
                      {item.badge}
                    </Badge>
                  )}
                </Button>
              </Link>
            ))}

            {/* Active Filters Indicator */}
            {activeFilterCount > 0 && pathname.startsWith('/products') && (
              <div className="flex items-center gap-1 ml-2 px-2 py-1 rounded-md bg-primary/10 text-primary text-sm">
                <Filter className="h-3 w-3" />
                <span>{activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}