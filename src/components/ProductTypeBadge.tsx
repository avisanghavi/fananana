import { Badge } from '@/components/ui/badge';
import { Clock, ChefHat } from 'lucide-react';
import type { ProductType } from '@/types/product.types';

interface ProductTypeBadgeProps {
  productType: ProductType;
  size?: 'sm' | 'default';
  showIcon?: boolean;
}

export default function ProductTypeBadge({ 
  productType, 
  size = 'default',
  showIcon = true 
}: ProductTypeBadgeProps) {
  const config = {
    'ready-to-eat': {
      label: 'Ready to Eat',
      variant: 'secondary' as const,
      icon: Clock,
      className: 'bg-primary/10 text-primary border-primary/20'
    },
    'meal-kit': {
      label: 'Meal Kit',
      variant: 'outline' as const,
      icon: ChefHat,
      className: 'bg-accent text-accent-foreground border-accent'
    }
  };

  const { label, variant, icon: Icon, className } = config[productType];
  
  return (
    <Badge 
      variant={variant} 
      className={`${className} ${size === 'sm' ? 'text-xs px-2 py-0.5' : ''} inline-flex items-center gap-1`}
    >
      {showIcon && <Icon className={`${size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'}`} />}
      {label}
    </Badge>
  );
}