'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Filter, X, Clock, ChefHat, RotateCcw } from 'lucide-react';
import { useProductStore } from '@/stores/product.store';
import type { ProductFilters } from '@/types/product.types';

interface ProductTypeFilterProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function ProductTypeFilter({ 
  isOpen = false, 
  onToggle 
}: ProductTypeFilterProps) {
  const { filters, updateFilters, resetFilters, filteredProducts } = useProductStore();
  const [localFilters, setLocalFilters] = useState<ProductFilters>(filters);

  const handleApplyFilters = () => {
    updateFilters(localFilters);
    onToggle?.();
  };

  const handleResetFilters = () => {
    const defaultFilters: ProductFilters = {
      productType: 'all',
      inStockOnly: false,
      sortBy: 'name',
      sortDirection: 'asc'
    };
    setLocalFilters(defaultFilters);
    resetFilters();
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.productType && filters.productType !== 'all') count++;
    if (filters.inStockOnly) count++;
    if (filters.maxPrepTime) count++;
    if (filters.category) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={onToggle}
        className="relative"
        aria-label="Toggle filters"
      >
        <Filter className="h-4 w-4 mr-2" />
        Filters
        {activeFilterCount > 0 && (
          <Badge 
            variant="secondary" 
            className="ml-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {activeFilterCount}
          </Badge>
        )}
      </Button>
    );
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Filters</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetFilters}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Reset all filters"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            {onToggle && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggle}
                aria-label="Close filters"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        {filteredProducts.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Product Type Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Product Type</Label>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={localFilters.productType === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLocalFilters({ ...localFilters, productType: 'all' })}
              className="flex items-center gap-1 text-xs"
            >
              All
            </Button>
            <Button
              variant={localFilters.productType === 'ready-to-eat' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLocalFilters({ ...localFilters, productType: 'ready-to-eat' })}
              className="flex items-center gap-1 text-xs"
            >
              <Clock className="h-3 w-3" />
              Ready
            </Button>
            <Button
              variant={localFilters.productType === 'meal-kit' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLocalFilters({ ...localFilters, productType: 'meal-kit' })}
              className="flex items-center gap-1 text-xs"
            >
              <ChefHat className="h-3 w-3" />
              Kit
            </Button>
          </div>
        </div>

        <Separator />

        {/* Max Prep Time */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Max Prep Time</Label>
          <Select
            value={localFilters.maxPrepTime?.toString() || ''}
            onValueChange={(value) => 
              setLocalFilters({ 
                ...localFilters, 
                maxPrepTime: value ? parseInt(value) : undefined 
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Any duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Any duration</SelectItem>
              <SelectItem value="5">5 minutes or less</SelectItem>
              <SelectItem value="10">10 minutes or less</SelectItem>
              <SelectItem value="15">15 minutes or less</SelectItem>
              <SelectItem value="30">30 minutes or less</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Sort Options */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Sort By</Label>
          <Select
            value={`${localFilters.sortBy}-${localFilters.sortDirection}`}
            onValueChange={(value) => {
              const [sortBy, sortDirection] = value.split('-') as [typeof localFilters.sortBy, typeof localFilters.sortDirection];
              setLocalFilters({ ...localFilters, sortBy, sortDirection });
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name-asc">Name (A-Z)</SelectItem>
              <SelectItem value="name-desc">Name (Z-A)</SelectItem>
              <SelectItem value="price-asc">Price (Low to High)</SelectItem>
              <SelectItem value="price-desc">Price (High to Low)</SelectItem>
              <SelectItem value="rating-desc">Rating (High to Low)</SelectItem>
              <SelectItem value="prepTime-asc">Prep Time (Shortest)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* In Stock Only */}
        <div className="flex items-center justify-between">
          <Label htmlFor="inStockOnly" className="text-sm font-medium">
            In stock only
          </Label>
          <Switch
            id="inStockOnly"
            checked={localFilters.inStockOnly}
            onCheckedChange={(checked) => 
              setLocalFilters({ ...localFilters, inStockOnly: checked })
            }
          />
        </div>

        {/* Apply Button */}
        <Button 
          onClick={handleApplyFilters}
          className="w-full mt-6"
        >
          Apply Filters
        </Button>
      </CardContent>
    </Card>
  );
}