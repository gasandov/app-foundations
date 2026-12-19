import { ScrollView } from 'react-native';

import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';

export type ChipOption<T> = Readonly<{ value: T; label: string }>;

type ChoiceChipsProps<T> = Readonly<{
  label: string;
  options: readonly ChipOption<T>[];
  /** Null when no option is chosen ("Cualquiera"). */
  value: T | null;
  onChange: (value: T | null) => void;
}>;

/** A labeled, scrolling row of single-choice chips, with "Cualquiera" first. */
export function ChoiceChips<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: ChoiceChipsProps<T>) {
  const all: readonly ChipOption<T | null>[] = [
    { value: null, label: es.recipeFilters.any },
    ...options,
  ];
  return (
    <VStack space="xs">
      <Text bold>{label}</Text>
      <ScrollView
        horizontal
        className="grow-0"
        showsHorizontalScrollIndicator={false}
        accessibilityRole="radiogroup"
        accessibilityLabel={label}
        contentContainerClassName="gap-2"
      >
        {all.map((option, index) => {
          const selected = option.value === value;
          return (
            <Button
              // Index first: a user's cuisine could be spelled like the "any" chip.
              key={`${index}-${option.label}`}
              size="sm"
              variant={selected ? 'default' : 'outline'}
              className="min-h-11"
              // gluestack's Button reads `role`; it ignores accessibilityRole and forces "button".
              role="radio"
              aria-checked={selected}
              onPress={() => onChange(option.value)}
            >
              <ButtonText>{option.label}</ButtonText>
            </Button>
          );
        })}
      </ScrollView>
    </VStack>
  );
}
