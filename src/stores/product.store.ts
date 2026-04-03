'use client';

import { create } from 'zustand';
import type { Product, ProductFilters, UserPreferences } from '@/types/product.types';

// Mock data for products
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Mediterranean Quinoa Bowl',
    description: 'Fresh quinoa with roasted vegetables, feta cheese, and lemon tahini dressing',
    price: 12.99,
    imageUrl: '/api/placeholder/300/200',
    productType: 'ready-to-eat',
    preparationInfo: {
      prepTime: 2,
      cookingRequired: false,
      servingInstructions: 'Remove from refrigeration 5 minutes before eating. Enjoy cold or heat for 30 seconds.'
    },
    category: 'Bowls',
    nutritionInfo: {
      calories: 420,
      protein: 18,
      carbs: 45,
      fat: 15
    },
    allergens: ['milk'],
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    tags: ['vegetarian', 'gluten-free', 'healthy'],
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Beef Stir-Fry Meal Kit',
    description: 'Premium beef strips with fresh vegetables and our signature teriyaki sauce',
    price: 18.99,
    imageUrl: '/api/placeholder/300/200',
    productType: 'meal-kit',
    preparationInfo: {
      prepTime: 5,
      cookTime: 15,
      difficulty: 'easy',
      cookingRequired: true,
      servingInstructions: 'Heat oil in pan, cook beef for 3-4 minutes, add vegetables and sauce, cook 8-10 minutes.'
    },
    category: 'Stir-Fry',
    nutritionInfo: {
      calories: 520,
      protein: 35,
      carbs: 28,
      fat: 22
    },
    allergens: ['soy', 'sesame'],
    rating: 4.8,
    reviewCount: 89,
    inStock: true,
    tags: ['high-protein', 'asian-fusion'],
    createdAt: '2024-01-20'
  },
  {
    id: '3',
    name: 'Caprese Salad',
    description: 'Fresh mozzarella, tomatoes, and basil with balsamic glaze',
    price: 9.99,
    imageUrl: '/api/placeholder/300/200',
    productType: 'ready-to-eat',
    preparationInfo: {
      prepTime: 1,
      cookingRequired: false,
      servingInstructions: 'Serve immediately. Best enjoyed fresh.'
    },
    category: 'Salads',
    nutritionInfo: {
      calories: 280,
      protein: 16,
      carbs: 12,
      fat: 20
    },
    allergens: ['milk'],
    rating: 4.3,
    reviewCount: 156,
    inStock: true,
    tags: ['vegetarian', 'italian', 'light'],
    createdAt: '2024-01-18'
  },
  {
    id: '4',
    name: 'Thai Green Curry Kit',
    description: 'Authentic Thai curry with coconut milk, vegetables, and jasmine rice',
    price: 16.99,
    imageUrl: '/api/placeholder/300/200',
    productType: 'meal-kit',
    preparationInfo: {
      prepTime: 8,
      cookTime: 20,
      difficulty: 'medium',
      cookingRequired: true,
      servingInstructions: 'Simmer curry paste with coconut milk, add vegetables, cook rice separately for 18 minutes.'
    },
    category: 'Curry',
    nutritionInfo: {
      calories: 480,
      protein: 12,
      carbs: 65,
      fat: 18
    },
    allergens: ['coconut'],
    rating: 4.6,
    reviewCount: 203,
    inStock: true,
    tags: ['vegan', 'spicy', 'thai'],
    createdAt: '2024-01-22'
  },
  {
    id: '5',
    name: 'Grilled Chicken Caesar Wrap',
    description: 'Grilled chicken breast with romaine, parmesan, and caesar dressing in a flour tortilla',
    price: 11.99,
    imageUrl: '/api/placeholder/300/200',
    productType: 'ready-to-eat',
    preparationInfo: {
      prepTime: 1,
      cookingRequired: false,
      servingInstructions: 'Ready to eat. Can be heated for 20 seconds if preferred warm.'
    },
    category: 'Wraps',
    nutritionInfo: {
      calories: 380,
      protein: 28,
      carbs: 32,
      fat: 16
    },
    allergens: ['milk', 'gluten', 'eggs'],
    rating: 4.4,
    reviewCount: 92,
    inStock: false,
    tags: ['high-protein', 'classic'],
    createdAt: '2024-01-25'
  },
  {
    id: '6',
    name: 'Mushroom Risotto Kit',
    description: 'Creamy arborio rice with mixed mushrooms, white wine, and parmesan',
    price: 19.99,
    imageUrl: '/api/placeholder/300/200',
    productType: 'meal-kit',
    preparationInfo: {
      prepTime: 10,
      cookTime: 25,
      difficulty: 'hard',
      cookingRequired: true,
      servingInstructions: 'Slowly add warm broth while stirring constantly. Cook until rice is creamy and al dente.'
    },
    category: 'Italian',
    nutritionInfo: {
      calories: 450,
      protein: 15,
      carbs: 72,
      fat: 12
    },
    allergens: ['milk', 'alcohol'],
    rating: 4.7,
    reviewCount: 67,
    inStock: true,
    tags: ['vegetarian', 'gourmet', 'comfort-food'],
    createdAt: '2024-01-28'
  }
];

interface ProductStore {
  products: Product[];
  filteredProducts: Product[];
  filters: ProductFilters;
  userPreferences: UserPreferences;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchProducts: () => Promise<void>;
  updateFilters: (newFilters: Partial<ProductFilters>) => void;
  updateUserPreferences: (preferences: Partial<UserPreferences>) => void;
  resetFilters: () => void;
  getProductById: (id: string) => Product | undefined;
}

const DEFAULT_FILTERS: ProductFilters = {
  productType: 'all',
  inStockOnly: false,
  sortBy: 'name',
  sortDirection: 'asc'
};

const DEFAULT_PREFERENCES: UserPreferences = {
  allergenRestrictions: [],
  favoriteCategories: []
};

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  filteredProducts: [],
  filters: DEFAULT_FILTERS,
  userPreferences: DEFAULT_PREFERENCES,
  isLoading: false,
  error: null,

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      set({ 
        products: MOCK_PRODUCTS,
        isLoading: false 
      });
      // Apply current filters after fetching
      get().updateFilters({});
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch products',
        isLoading: false 
      });
    }
  },

  updateFilters: (newFilters) => {
    const filters = { ...get().filters, ...newFilters };
    const { products } = get();
    
    let filteredProducts = [...products];

    // Filter by product type
    if (filters.productType && filters.productType !== 'all') {
      filteredProducts = filteredProducts.filter(
        (product) => product.productType === filters.productType
      );
    }

    // Filter by stock status
    if (filters.inStockOnly) {
      filteredProducts = filteredProducts.filter((product) => product.inStock);
    }

    // Filter by category
    if (filters.category) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category.toLowerCase() === filters.category?.toLowerCase()
      );
    }

    // Filter by max prep time
    if (filters.maxPrepTime) {
      filteredProducts = filteredProducts.filter(
        (product) => product.preparationInfo.prepTime <= filters.maxPrepTime!
      );
    }

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    // Sort products
    filteredProducts = [...filteredProducts].sort((a, b) => {
      const modifier = filters.sortDirection === 'asc' ? 1 : -1;
      
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name) * modifier;
        case 'price':
          return (a.price - b.price) * modifier;
        case 'rating':
          return (a.rating - b.rating) * modifier;
        case 'prepTime':
          return (a.preparationInfo.prepTime - b.preparationInfo.prepTime) * modifier;
        default:
          return 0;
      }
    });

    set({ filters, filteredProducts });
  },

  updateUserPreferences: async (preferences) => {
    const userPreferences = { ...get().userPreferences, ...preferences };
    set({ userPreferences });
    
    // Simulate API call to save preferences
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      console.log('User preferences saved:', userPreferences);
    } catch (error) {
      console.error('Failed to save user preferences:', error);
    }
  },

  resetFilters: () => {
    set({ filters: DEFAULT_FILTERS });
    get().updateFilters({});
  },

  getProductById: (id) => {
    return get().products.find((product) => product.id === id);
  }
}));