import { categories } from '@/lib/categories';
import { CategoryId } from '@/types/product';

interface CategoryBadgeProps {
  category: CategoryId;
  showIcon?: boolean;
}

export default function CategoryBadge({ category, showIcon = true }: CategoryBadgeProps) {
  const categoryData = categories[category];

  if (!categoryData) return null;

  return (
    <span className="inline-flex items-center gap-1 bg-gray-800 text-gray-300 text-xs font-medium px-2 py-1 rounded-full">
      {showIcon && <span>{categoryData.icon}</span>}
      <span>{categoryData.name}</span>
    </span>
  );
}
