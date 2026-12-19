import { Ionicons } from '@expo/vector-icons';
import { withUniwind } from 'uniwind';

/**
 * Ionicons that take their color from a theme class instead of a color value:
 * `<ThemedIonicons name="heart" colorClassName="accent-favorite" />`.
 */
export const ThemedIonicons = withUniwind(Ionicons);
