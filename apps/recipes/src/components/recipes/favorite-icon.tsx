import { Ionicons } from '@expo/vector-icons';

/** Rose red, readable on both the light and the dark theme backgrounds. */
const FAVORITE_COLOR = '#e11d48';

type FavoriteIconProps = Readonly<{
  /** Filled heart when true, outline when false. */
  filled: boolean;
  size: number;
}>;

/** The heart shown on favorite recipes. Decorative: nearby text says the same. */
export function FavoriteIcon({ filled, size }: FavoriteIconProps) {
  return (
    <Ionicons
      name={filled ? 'heart' : 'heart-outline'}
      size={size}
      color={FAVORITE_COLOR}
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  );
}
