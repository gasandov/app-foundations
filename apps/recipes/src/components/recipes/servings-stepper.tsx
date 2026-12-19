import { AccessibilityInfo } from 'react-native';

import { Button, ButtonText } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { es } from '@/i18n/es';
import { MAX_SERVINGS, MIN_SERVINGS, stepServings } from '@/lib/servings';

type ServingsStepperProps = Readonly<{
  servings: number;
  onChange: (servings: number) => void;
}>;

/** "Porciones" selector: − and + buttons around the current number of servings. */
export function ServingsStepper({ servings, onChange }: ServingsStepperProps) {
  function change(step: number) {
    const next = stepServings(servings, step);
    onChange(next);
    // Android reads the live region; iOS needs an explicit announcement.
    AccessibilityInfo.announceForAccessibility(es.recipeDetail.servingsValue(next));
  }

  return (
    <HStack space="md" className="items-center">
      <Text bold>{es.recipeDetail.servings}</Text>
      <Button
        variant="outline"
        className="min-h-11 min-w-11"
        accessibilityLabel={es.recipeDetail.fewerServings}
        isDisabled={servings <= MIN_SERVINGS}
        onPress={() => change(-1)}
      >
        <ButtonText>{es.recipeDetail.decrease}</ButtonText>
      </Button>
      <Text
        size="lg"
        bold
        className="min-w-8 text-center"
        accessibilityLabel={es.recipeDetail.servingsValue(servings)}
        accessibilityLiveRegion="polite"
      >
        {servings}
      </Text>
      <Button
        variant="outline"
        className="min-h-11 min-w-11"
        accessibilityLabel={es.recipeDetail.moreServings}
        isDisabled={servings >= MAX_SERVINGS}
        onPress={() => change(1)}
      >
        <ButtonText>{es.recipeDetail.increase}</ButtonText>
      </Button>
    </HStack>
  );
}
