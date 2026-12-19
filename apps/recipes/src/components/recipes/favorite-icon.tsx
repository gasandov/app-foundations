import { ThemedIonicons } from '@/components/themed-icon';

type FavoriteIconProps = Readonly<{
  /** Filled heart when true, outline when false. */
  filled: boolean;
  size: number;
}>;

/** The heart shown on favorite recipes. Decorative: nearby text says the same. */
export function FavoriteIcon({ filled, size }: FavoriteIconProps) {
  return (
    <ThemedIonicons
      name={filled ? 'heart' : 'heart-outline'}
      size={size}
      colorClassName="accent-favorite"
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  );
}
