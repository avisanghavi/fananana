'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import ProductTypeBadge from '@/components/ProductTypeBadge';
import PreparationInfo from '@/components/PreparationInfo';
import type { Product } from '@/types/product.types';

interface ProductCardProps {
  product: Product;
  onViewDetails?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  variant?: 'default' | 'compact';
}

export default function ProductCard({ 
  product, 
  onViewDetails, 
  onAddToCart,
  variant = 'default' 
}: ProductCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleViewDetails = () => {
    onViewDetails?.(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart?.(product.id);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <Card 
      className={`group hover:shadow-md transition-all duration-200 cursor-pointer ${
        !product.inStock ? 'opacity-75' : ''
      }`}
      onClick={handleViewDetails}
    >
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          {/* Product Image */}
          <div className="aspect-video bg-muted">
            {!imageError ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                onError={() => setImageError(true)}
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                Image unavailable
              </div>
            )}
          </div>

          {/* Top badges */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <ProductTypeBadge productType={product.productType} size="sm" />
            {!product.inStock && (
              <Badge variant="destructive" className="text-xs">
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Favorite button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-background/80 hover:bg-background backdrop-blur-sm"
            onClick={handleToggleFavorite}
            aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart 
              className={`h-4 w-4 ${
                isFavorited 
                  ? 'fill-destructive text-destructive' 
                  : 'text-muted-foreground hover:text-foreground'
              }`} 
            />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-3">
        {/* Product Name & Price */}
        <div className="space-y-1">
          <h3 className="font-semibold text-lg tracking-tight line-clamp-1">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price and Rating */}
        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold tracking-tight">
            {formatPrice(product.price)}
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-medium">{product.rating}</span>
            <span>({product.reviewCount})</span>
          </div>
        </div>

        {/* Preparation Info */}
        <PreparationInfo 
          preparationInfo={product.preparationInfo} 
          variant="compact" 
        />

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {product.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{product.tags.length - 3} more
              </Badge>
            )}
          </div>
        )}

        {/* Allergen Info */}
        {product.allergens.length > 0 && (
          <div className="text-xs text-muted-foreground">
            <span className="font-medium">Contains:</span> {product.allergens.join(', ')}
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="flex gap-2 w-full">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleViewDetails}
          >
            View Details
          </Button>
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}