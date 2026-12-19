import {
  courseForRecipe,
  courseLabel,
  isCourse,
  type MenuDish,
  planWeek,
  visibleMeals,
  weekColumns,
} from '../menu';

const NO_EXTRA_MEALS = { showBreakfast: false, showDinner: false };

function dish(overrides: Partial<MenuDish>): MenuDish {
  return {
    id: 'd1',
    day: 0,
    meal: 'lunch',
    course: 'main',
    servings: 4,
    recipeId: 'r1',
    title: 'Mole',
    photoUri: '',
    ...overrides,
  };
}

describe('courseForRecipe', () => {
  it('maps a recipe course to the menu course', () => {
    expect(courseForRecipe('Plato fuerte')).toBe('main');
    expect(courseForRecipe('Guarnición')).toBe('side');
    expect(courseForRecipe('postre')).toBe('dessert');
    expect(courseForRecipe('Sopa')).toBe('soup');
    expect(courseForRecipe('Crema de elote')).toBe('soup');
    expect(courseForRecipe('Entrada')).toBe('starter');
    expect(courseForRecipe('Agua fresca')).toBe('drink');
  });

  it('splits words on punctuation too', () => {
    expect(courseForRecipe('Postre/Bebida')).toBe('dessert');
    expect(courseForRecipe('Sopa, caldo')).toBe('soup');
  });

  it('matches whole words, so "te" is not found inside other words', () => {
    expect(courseForRecipe('Caliente')).toBe('main');
  });

  it('defaults to plato fuerte', () => {
    expect(courseForRecipe('')).toBe('main');
    expect(courseForRecipe('Desayuno')).toBe('main');
  });
});

describe('isCourse', () => {
  it('knows the course codes', () => {
    expect(isCourse('dessert')).toBe(true);
    expect(isCourse('Postre')).toBe(false);
  });
});

describe('courseLabel', () => {
  it('shows known courses in Spanish and other text as it is', () => {
    expect(courseLabel('side')).toBe('Guarnición');
    expect(courseLabel('Botana')).toBe('Botana');
  });
});

describe('visibleMeals', () => {
  it('shows only comida by default', () => {
    expect(visibleMeals(NO_EXTRA_MEALS, [])).toEqual(['lunch']);
  });

  it('adds desayuno and cena when turned on, in order', () => {
    expect(visibleMeals({ showBreakfast: true, showDinner: true }, [])).toEqual([
      'breakfast',
      'lunch',
      'dinner',
    ]);
  });

  it('keeps a meal that already has dishes, even when turned off', () => {
    expect(visibleMeals(NO_EXTRA_MEALS, ['dinner'])).toEqual(['lunch', 'dinner']);
  });
});

describe('planWeek', () => {
  it('always has seven days with the visible meals', () => {
    const week = planWeek([], NO_EXTRA_MEALS);
    expect(week).toHaveLength(7);
    expect(week.map((day) => day.day)).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect(week[3]?.meals).toEqual([{ meal: 'lunch', dishes: [] }]);
  });

  it('puts each dish in its day and meal, in serving order then by name', () => {
    const dishes = [
      dish({ id: 'a', course: 'dessert', title: 'Flan' }),
      dish({ id: 'b', course: 'main', title: 'Pollo' }),
      dish({ id: 'c', course: 'Botanas de CHEF', title: 'Totopos' }),
      dish({ id: 'd', course: 'soup', title: 'Sopa de fideo' }),
      dish({ id: 'e', course: 'main', title: 'Enchiladas' }),
      dish({ id: 'f', day: 2, meal: 'dinner', title: 'Tacos' }),
    ];
    const week = planWeek(dishes, NO_EXTRA_MEALS);
    const monday = week[0]?.meals.find((meal) => meal.meal === 'lunch');
    expect(monday?.dishes.map((item) => item.id)).toEqual(['d', 'e', 'b', 'a', 'c']);
    expect(week[2]?.meals.map((meal) => meal.meal)).toEqual(['lunch', 'dinner']);
    expect(week[2]?.meals[1]?.dishes.map((item) => item.id)).toEqual(['f']);
  });
});

describe('weekColumns', () => {
  it('shows one day per row on phones, more on wider screens', () => {
    expect(weekColumns(390)).toBe(1);
    expect(weekColumns(700)).toBe(2);
    expect(weekColumns(1280)).toBe(3);
  });
});
