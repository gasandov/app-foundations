import { Link } from 'expo-router';

import { DishRow } from '@/components/menu/dish-row';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';
import type { PlannedDay } from '@/lib/menu';
import { dayLabel } from '@/lib/week';

type DayCardProps = Readonly<{
  weekStart: string;
  plannedDay: PlannedDay;
  isToday: boolean;
}>;

/** One day of the menu: its date, each visible meal with its dishes, and "Agregar platillo". */
export function DayCard({ weekStart, plannedDay, isToday }: DayCardProps) {
  const label = dayLabel(weekStart, plannedDay.day);
  // With only comida on, the meal's name adds nothing, so it is left out.
  const showMealNames = plannedDay.meals.length > 1;
  return (
    <VStack
      space="sm"
      className={`rounded-xl border p-4 ${isToday ? 'border-primary' : 'border-border'}`}
    >
      <HStack space="sm" className="items-center">
        <Heading size="md" className="flex-1">
          {label}
        </Heading>
        {isToday ? (
          <Text
            size="sm"
            bold
            className="rounded-full bg-primary px-2.5 py-0.5 text-primary-foreground"
          >
            {es.menu.today}
          </Text>
        ) : null}
      </HStack>
      {plannedDay.meals.map(({ meal, dishes }) => (
        <VStack key={meal} space="xs">
          {showMealNames ? (
            <Text size="sm" bold className="uppercase tracking-wide text-muted-foreground">
              {es.menu.meals[meal]}
            </Text>
          ) : null}
          {dishes.length === 0 ? (
            <Text size="sm" className="py-1 text-muted-foreground">
              {es.menu.noDishes}
            </Text>
          ) : (
            dishes.map((dish) => <DishRow key={dish.id} dish={dish} />)
          )}
        </VStack>
      ))}
      <Link
        href={{ pathname: '/menu/add', params: { week: weekStart, day: String(plannedDay.day) } }}
        asChild
      >
        <Button
          variant="outline"
          className="min-h-11 self-start"
          accessibilityLabel={es.menu.addDishTo(label)}
        >
          <ButtonText>{es.menu.addDish}</ButtonText>
        </Button>
      </Link>
    </VStack>
  );
}
