'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, ShoppingCart, Heart, Star, Users, Clock } from 'lucide-react';
import { useProductStore } from '@/stores/product.store';
import ProductTypeBadge from '@/components/ProductTypeBadge';
import PreparationInfo from '@/components/PreparationInfo';
import Navigation from '@/components/Navigation';
import type { Product } from '@/types/product.types';

interface ProductDetailPageProps {
  params: { id: string };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { getProductById, fetchProducts } = useProductStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      setIsLoading(true);
      
      // Ensure products are loaded
      await fetchProducts();
      
      const foundProduct = getProductById(params.id);
      setProduct(foundProduct || null);
      setIsLoading(false);
    };

    loadProduct();
  }, [params.id, getProductById, fetchProducts]);

  const handleAddToCart = () => {
    if (!product) return;
    console.log(`Add ${quantity} of ${product.name} to cart`);
    // In real app: addToCart(product.id, quantity);
  };

  const handleToggleFavorite = () => {
    setIsFavorited(!isFavorited);
    // In real app: toggleFavorite(product.id);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  if (isLoading) {
    return (
      <>
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Skeleton */}
            <div className="aspect-square bg-muted animate-pulse rounded-lg" />
            
            {/* Content Skeleton */}
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="h-8 w-3/4 bg-muted animate-pulse rounded" />
                <div className="h-4 w-full bg-muted animate-pulse rounded" />
                <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
              </div>
              <div className="h-10 w-32 bg-muted animate-pulse rounded" />
              <div className="h-20 bg-muted animate-pulse rounded" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Alert variant="destructive">
            <AlertDescription>
              Product not found. Please check the URL or browse our menu.
            </AlertDescription>
          </Alert>
          <Button variant="outline" className="mt-4" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in-0 duration-500">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Menu
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="animate-in fade-in-0 slide-in-from-left-4 duration-700">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              {!imageError ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  Image unavailable
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-700 delay-150">
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <ProductTypeBadge productType={product.productType} />
                  <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleToggleFavorite}
                  aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart className={`h-5 w-5 ${isFavorited ? 'fill-destructive text-destructive' : ''}`} />
                </Button>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Rating and Reviews */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">Serves 1-2</span>
                </div>
              </div>
            </div>

            {/* Price and Stock */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <p className="text-4xl font-bold tracking-tight">{formatPrice(product.price)}</p>
                {!product.inStock && (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>

              {product.inStock && (
                <div className="flex items-center gap-3">
                  <label htmlFor="quantity" className="text-sm font-medium">Quantity:</label>
                  <select
                    id="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="rounded border border-input bg-background px-3 py-1 text-sm"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1"
                size="lg"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {product.inStock ? `Add to Cart - ${formatPrice(product.price * quantity)}` : 'Out of Stock'}
              </Button>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Features:</p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Information */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-300">
          {/* Preparation Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Preparation Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <PreparationInfo preparationInfo={product.preparationInfo} variant="detailed" />
            </CardContent>
          </Card>

          {/* Nutrition & Allergens */}
          <Card>
            <CardHeader>
              <CardTitle>Nutrition & Allergens</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {product.nutritionInfo && (
                <div>
                  <h4 className="font-medium mb-2">Nutrition per serving:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span>Calories</span>
                      <span className="font-medium">{product.nutritionInfo.calories}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Protein</span>
                      <span className="font-medium">{product.nutritionInfo.protein}g</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Carbs</span>
                      <span className="font-medium">{product.nutritionInfo.carbs}g</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fat</span>
                      <span className="font-medium">{product.nutritionInfo.fat}g</span>
                    </div>
                  </div>
                </div>
              )}

              <Separator />

              <div>
                <h4 className="font-medium mb-2">Allergen Information:</h4>
                {product.allergens.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {product.allergens.map((allergen) => (
                      <Badge key={allergen} variant="outline" className="text-xs">
                        Contains {allergen}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No common allergens</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}