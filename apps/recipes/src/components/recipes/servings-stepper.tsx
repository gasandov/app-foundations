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
  return (
    <HStack space="md" className="items-center">
      <Text bold>{es.recipeDetail.servings}</Text>
      <Button
        size="sm"
        variant="outline"
        accessibilityLabel={es.recipeDetail.fewerServings}
        isDisabled={servings <= MIN_SERVINGS}
        onPress={() => onChange(stepServings(servings, -1))}
      >
        <ButtonText>−</ButtonText>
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
        size="sm"
        variant="outline"
        accessibilityLabel={es.recipeDetail.moreServings}
        isDisabled={servings >= MAX_SERVINGS}
        onPress={() => onChange(stepServings(servings, 1))}
      >
        <ButtonText>+</ButtonText>
      </Button>
    </HStack>
  );
}
