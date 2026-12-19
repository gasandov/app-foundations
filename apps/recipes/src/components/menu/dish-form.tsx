import { ChoiceChips, type ChipOption } from '@/components/recipes/choice-chips';
import { ServingsStepper } from '@/components/recipes/servings-stepper';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';
import { COURSES, courseLabel, isCourse, type Meal } from '@/lib/menu';
import { DAYS_IN_WEEK, dateOfDay, dayLabel } from '@/lib/week';
import type { DishPlacement } from '@/store/menus';

type DishFormProps = Readonly<{
  weekStart: string;
  value: DishPlacement;
  /** The meals that can be chosen, in order. */
  meals: readonly Meal[];
  onChange: (value: DishPlacement) => void;
}>;

function courseOptions(current: string): readonly ChipOption<string>[] {
  const options = COURSES.map((course) => ({ value: course, label: courseLabel(course) }));
  // A course written another way (e.g. by CHEF later) stays choosable.
  return isCourse(current) ? options : [...options, { value: current, label: current }];
}

/** The day, meal, course and servings of a dish on the menu. */
export function DishForm({ weekStart, value, meals, onChange }: DishFormProps) {
  const dayOptions: readonly ChipOption<number>[] = Array.from(
    { length: DAYS_IN_WEEK },
    (_, day) => ({
      value: day,
      label: es.week.shortDayDate(
        es.week.shortDays[day] ?? '',
        dateOfDay(weekStart, day).getDate(),
      ),
      accessibilityLabel: dayLabel(weekStart, day),
    }),
  );
  const mealOptions: readonly ChipOption<Meal>[] = meals.map((meal) => ({
    value: meal,
    label: es.menu.meals[meal],
  }));

  return (
    <VStack space="lg">
      <ServingsStepper
        servings={value.servings}
        onChange={(servings) => onChange({ ...value, servings })}
      />
      <ChoiceChips
        label={es.dishForm.course}
        options={courseOptions(value.course)}
        value={value.course}
        allowAny={false}
        wrap
        onChange={(course) => onChange({ ...value, course: course ?? value.course })}
      />
      <ChoiceChips
        label={es.dishForm.day}
        options={dayOptions}
        value={value.day}
        allowAny={false}
        wrap
        onChange={(day) => onChange({ ...value, day: day ?? value.day })}
      />
      {mealOptions.length > 1 ? (
        <ChoiceChips
          label={es.dishForm.meal}
          options={mealOptions}
          value={value.meal}
          allowAny={false}
          wrap
          onChange={(meal) => onChange({ ...value, meal: meal ?? value.meal })}
        />
      ) : null}
    </VStack>
  );
}
