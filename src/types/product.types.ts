export type ProductType = 'ready-to-eat' | 'meal-kit';

export interface PreparationInfo {
  prepTime: number; // in minutes
  cookTime?: number; // in minutes (only for meal kits)
  difficulty?: 'easy' | 'medium' | 'hard'; // only for meal kits
  servingInstructions?: string;
  cookingRequired: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  productType: ProductType;
  preparationInfo: PreparationInfo;
  category: string;
  nutritionInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  allergens: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  tags: string[];
  createdAt: string;
}

export interface ProductFilters {
  productType?: ProductType | 'all';
  category?: string;
  maxPrepTime?: number;
  inStockOnly: boolean;
  search?: string;
  sortBy: 'name' | 'price' | 'rating' | 'prepTime';
  sortDirection: 'asc' | 'desc';
}

export interface UserPreferences {
  preferredProductType?: ProductType;
  maxPrepTime?: number;
  allergenRestrictions: string[];
  favoriteCategories: string[];
}