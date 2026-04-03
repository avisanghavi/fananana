import { Clock, Flame, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { PreparationInfo as PrepInfo } from '@/types/product.types';

interface PreparationInfoProps {
  preparationInfo: PrepInfo;
  variant?: 'compact' | 'detailed';
}

export default function PreparationInfo({ 
  preparationInfo, 
  variant = 'compact' 
}: PreparationInfoProps) {
  const { prepTime, cookTime, difficulty, servingInstructions, cookingRequired } = preparationInfo;

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span>{prepTime} min prep</span>
        </div>
        {cookTime && (
          <div className="flex items-center gap-1">
            <Flame className="h-4 w-4" />
            <span>{cookTime} min cook</span>
          </div>
        )}
        {difficulty && (
          <Badge variant="outline" className="text-xs">
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </Badge>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Preparation Time */}
        <div className="flex items-center gap-2">
          <div className="rounded-md bg-muted p-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium">Prep Time</p>
            <p className="text-sm text-muted-foreground">{prepTime} minutes</p>
          </div>
        </div>

        {/* Cooking Time (if applicable) */}
        {cookTime && (
          <div className="flex items-center gap-2">
            <div className="rounded-md bg-muted p-2">
              <Flame className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Cook Time</p>
              <p className="text-sm text-muted-foreground">{cookTime} minutes</p>
            </div>
          </div>
        )}

        {/* Difficulty (for meal kits) */}
        {difficulty && (
          <div className="flex items-center gap-2">
            <div className="rounded-md bg-muted p-2">
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Difficulty</p>
              <Badge variant="outline" className="mt-1">
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </Badge>
            </div>
          </div>
        )}

        {/* Cooking Required Status */}
        <div className="flex items-center gap-2">
          <div className="rounded-md bg-muted p-2">
            <div className={`h-2 w-2 rounded-full ${cookingRequired ? 'bg-destructive' : 'bg-primary'}`} />
          </div>
          <div>
            <p className="text-sm font-medium">
              {cookingRequired ? 'Cooking Required' : 'Ready to Eat'}
            </p>
            <p className="text-xs text-muted-foreground">
              {cookingRequired ? 'Requires cooking' : 'No cooking needed'}
            </p>
          </div>
        </div>
      </div>

      {/* Serving Instructions */}
      {servingInstructions && (
        <div className="rounded-lg bg-muted/50 p-4">
          <h4 className="text-sm font-medium mb-2">Instructions</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {servingInstructions}
          </p>
        </div>
      )}
    </div>
  );
}