'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Search, Grid, List, Package } from 'lucide-react';
import { useProductStore } from '@/stores/product.store';
import ProductCard from '@/components/ProductCard';
import ProductTypeFilter from '@/components/ProductTypeFilter';
import Navigation from '@/components/Navigation';

function ProductCardSkeleton() {
  return (
    <Card>
      <div className="aspect-video bg-muted animate-pulse rounded-t-lg" />
      <CardContent className="p-4 space-y-3">
        <div className="space-y-2">
          <div className="h-5 w-3/4 bg-muted animate-pulse rounded" />
          <div className="h-4 w-full bg-muted animate-pulse rounded" />
          <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
        </div>
        <div className="flex justify-between items-center">
          <div className="h-6 w-16 bg-muted animate-pulse rounded" />
          <div className="h-4 w-20 bg-muted animate-pulse rounded" />
        </div>
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-muted animate-pulse rounded-full" />
          <div className="h-6 w-20 bg-muted animate-pulse rounded-full" />
        </div>
        <div className="flex gap-2 pt-2">
          <div className="h-9 flex-1 bg-muted animate-pulse rounded" />
          <div className="h-9 flex-1 bg-muted animate-pulse rounded" />
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProductListing() {
  const { 
    filteredProducts, 
    isLoading, 
    error, 
    filters, 
    updateFilters, 
    fetchProducts 
  } = useProductStore();

  const [searchQuery, setSearchQuery] = useState(filters.search || '');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Initialize products on mount
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Handle search with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      updateFilters({ search: searchQuery || undefined });
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, updateFilters]);

  const handleViewDetails = (productId: string) => {
    // In a real app, this would navigate to product detail page
    console.log('View product details:', productId);
    // router.push(`/products/${productId}`);
  };

  const handleAddToCart = (productId: string) => {
    // In a real app, this would add to cart
    console.log('Add to cart:', productId);
    // addToCart(productId);
  };

  if (error) {
    return (
      <>
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Alert variant="destructive">
            <AlertDescription>
              {error}. Please try again later.
            </AlertDescription>
          </Alert>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Our Menu</h1>
              <p className="mt-1 text-muted-foreground">
                Choose from ready-to-eat meals or cook-at-home meal kits
              </p>
            </div>
          </div>
        </div>

        {/* Search and Controls */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Filter Toggle */}
            <ProductTypeFilter
              isOpen={showFilters}
              onToggle={() => setShowFilters(!showFilters)}
            />
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="flex justify-end animate-in fade-in-0 slide-in-from-top-2 duration-200">
              <ProductTypeFilter
                isOpen={true}
                onToggle={() => setShowFilters(false)}
              />
            </div>
          )}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in-0 duration-500">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No products found</h3>
            <p className="text-muted-foreground mt-1 max-w-sm">
              {filters.search 
                ? `No products match "${filters.search}". Try adjusting your search or filters.`
                : 'No products match your current filters. Try adjusting your criteria.'
              }
            </p>
            <Button 
              className="mt-4" 
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                updateFilters({ search: undefined });
              }}
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard
                  product={product}
                  onViewDetails={handleViewDetails}
                  onAddToCart={handleAddToCart}
                  variant={viewMode === 'list' ? 'compact' : 'default'}
                />
              </div>
            ))}
          </div>
        )}

        {/* Results Summary */}
        {!isLoading && filteredProducts.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              {filters.productType && filters.productType !== 'all' && (
                <span> of type "{filters.productType.replace('-', ' ')}"</span>
              )}
            </p>
          </div>
        )}
      </div>
    </>
  );
}