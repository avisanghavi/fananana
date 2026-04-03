'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Settings, Clock, ChefHat, X, Check } from 'lucide-react';
import { useProductStore } from '@/stores/product.store';
import Navigation from '@/components/Navigation';
import type { UserPreferences, ProductType } from '@/types/product.types';

const ALLERGENS = [
  'milk', 'eggs', 'fish', 'shellfish', 'tree nuts', 'peanuts', 
  'wheat', 'soybeans', 'sesame', 'coconut', 'gluten'
];

const CATEGORIES = [
  'Bowls', 'Salads', 'Wraps', 'Stir-Fry', 'Curry', 'Italian', 
  'Asian Fusion', 'Mediterranean', 'Mexican', 'Comfort Food'
];

const PREP_TIME_OPTIONS = [
  { value: 5, label: '5 minutes or less' },
  { value: 10, label: '10 minutes or less' },
  { value: 15, label: '15 minutes or less' },
  { value: 30, label: '30 minutes or less' },
  { value: 60, label: '1 hour or less' }
];

export default function PreferencesPage() {
  const { userPreferences, updateUserPreferences } = useProductStore();
  const [preferences, setPreferences] = useState<UserPreferences>(userPreferences);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSavePreferences = async () => {
    setIsSaving(true);
    try {
      await updateUserPreferences(preferences);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to save preferences:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleProductTypeChange = (productType: ProductType | undefined) => {
    setPreferences({
      ...preferences,
      preferredProductType: productType
    });
  };

  const handleMaxPrepTimeChange = (maxPrepTime: number | undefined) => {
    setPreferences({
      ...preferences,
      maxPrepTime
    });
  };

  const handleAllergenToggle = (allergen: string, checked: boolean) => {
    const allergenRestrictions = checked
      ? [...preferences.allergenRestrictions, allergen]
      : preferences.allergenRestrictions.filter(a => a !== allergen);
    
    setPreferences({
      ...preferences,
      allergenRestrictions
    });
  };

  const handleCategoryToggle = (category: string, checked: boolean) => {
    const favoriteCategories = checked
      ? [...preferences.favoriteCategories, category]
      : preferences.favoriteCategories.filter(c => c !== category);
    
    setPreferences({
      ...preferences,
      favoriteCategories
    });
  };

  const clearAllPreferences = () => {
    const defaultPreferences: UserPreferences = {
      preferredProductType: undefined,
      maxPrepTime: undefined,
      allergenRestrictions: [],
      favoriteCategories: []
    };
    setPreferences(defaultPreferences);
  };

  return (
    <>
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in-0 duration-500">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            className="mb-4"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="flex items-center gap-3 mb-2">
            <Settings className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">Preferences</h1>
          </div>
          <p className="text-muted-foreground">
            Customize your experience by setting your meal preferences and dietary restrictions.
          </p>
        </div>

        <div className="space-y-6">
          {/* Product Type Preference */}
          <Card>
            <CardHeader>
              <CardTitle>Product Type Preference</CardTitle>
              <CardDescription>
                Choose your preferred meal type to see more relevant options first
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button
                  variant={!preferences.preferredProductType ? 'default' : 'outline'}
                  onClick={() => handleProductTypeChange(undefined)}
                  className="h-16 flex flex-col items-center gap-2"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <ChefHat className="h-4 w-4" />
                  </div>
                  <span>No Preference</span>
                </Button>
                <Button
                  variant={preferences.preferredProductType === 'ready-to-eat' ? 'default' : 'outline'}
                  onClick={() => handleProductTypeChange('ready-to-eat')}
                  className="h-16 flex flex-col items-center gap-2"
                >
                  <Clock className="h-5 w-5" />
                  <span>Ready-to-Eat</span>
                </Button>
                <Button
                  variant={preferences.preferredProductType === 'meal-kit' ? 'default' : 'outline'}
                  onClick={() => handleProductTypeChange('meal-kit')}
                  className="h-16 flex flex-col items-center gap-2"
                >
                  <ChefHat className="h-5 w-5" />
                  <span>Meal Kits</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Preparation Time Limit */}
          <Card>
            <CardHeader>
              <CardTitle>Maximum Preparation Time</CardTitle>
              <CardDescription>
                Set a limit on preparation time to filter out longer cooking options
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Label>Maximum prep time</Label>
                <Select
                  value={preferences.maxPrepTime?.toString() || ''}
                  onValueChange={(value) => 
                    handleMaxPrepTimeChange(value ? parseInt(value) : undefined)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="No time limit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">No time limit</SelectItem>
                    {PREP_TIME_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value.toString()}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Allergen Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Dietary Restrictions
                {preferences.allergenRestrictions.length > 0 && (
                  <Badge variant="secondary">
                    {preferences.allergenRestrictions.length} selected
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                Select any allergens or ingredients you need to avoid
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {ALLERGENS.map((allergen) => {
                  const isRestricted = preferences.allergenRestrictions.includes(allergen);
                  return (
                    <div key={allergen} className="flex items-center space-x-2">
                      <Checkbox
                        id={allergen}
                        checked={isRestricted}
                        onCheckedChange={(checked) => 
                          handleAllergenToggle(allergen, checked as boolean)
                        }
                      />
                      <Label
                        htmlFor={allergen}
                        className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                          isRestricted ? 'text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        {allergen.charAt(0).toUpperCase() + allergen.slice(1)}
                      </Label>
                    </div>
                  );
                })}
              </div>

              {preferences.allergenRestrictions.length > 0 && (
                <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium mb-2">Your restrictions:</p>
                  <div className="flex flex-wrap gap-1">
                    {preferences.allergenRestrictions.map((allergen) => (
                      <Badge 
                        key={allergen} 
                        variant="destructive" 
                        className="text-xs cursor-pointer"
                        onClick={() => handleAllergenToggle(allergen, false)}
                      >
                        {allergen}
                        <X className="h-3 w-3 ml-1" />
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Favorite Categories */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Favorite Categories
                {preferences.favoriteCategories.length > 0 && (
                  <Badge variant="secondary">
                    {preferences.favoriteCategories.length} selected
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                Select your favorite food categories to see more of what you love
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((category) => {
                  const isFavorite = preferences.favoriteCategories.includes(category);
                  return (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={isFavorite}
                        onCheckedChange={(checked) => 
                          handleCategoryToggle(category, checked as boolean)
                        }
                      />
                      <Label
                        htmlFor={category}
                        className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                          isFavorite ? 'text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        {category}
                      </Label>
                    </div>
                  );
                })}
              </div>

              {preferences.favoriteCategories.length > 0 && (
                <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium mb-2">Your favorites:</p>
                  <div className="flex flex-wrap gap-1">
                    {preferences.favoriteCategories.map((category) => (
                      <Badge 
                        key={category} 
                        variant="secondary" 
                        className="text-xs cursor-pointer"
                        onClick={() => handleCategoryToggle(category, false)}
                      >
                        {category}
                        <X className="h-3 w-3 ml-1" />
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Separator />

          {/* Action Buttons */}
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={clearAllPreferences}
              disabled={
                !preferences.preferredProductType &&
                !preferences.maxPrepTime &&
                preferences.allergenRestrictions.length === 0 &&
                preferences.favoriteCategories.length === 0
              }
            >
              Clear All
            </Button>

            <div className="flex items-center gap-3">
              {saveSuccess && (
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Check className="h-4 w-4" />
                  Preferences saved!
                </div>
              )}
              <Button
                onClick={handleSavePreferences}
                disabled={isSaving}
                className="min-w-24"
              >
                {isSaving ? 'Saving...' : 'Save Preferences'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}