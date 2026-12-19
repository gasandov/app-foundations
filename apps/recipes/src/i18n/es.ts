/**
 * All user-facing text for the Recipes app (Mexican Spanish).
 * Components must read strings from here; never hard-code UI text.
 */
export const es = {
  appName: 'Recetas',
  tabs: {
    recipes: 'Recetas',
    menu: 'Menú',
    groceryList: 'Lista de compras',
    settings: 'Ajustes',
  },
  recipes: {
    title: 'Recetas',
    empty: 'Aún no tienes recetas. Pronto podrás agregar la primera.',
    searchPlaceholder: 'Buscar receta',
    searchLabel: 'Buscar recetas por nombre',
    noResults: (query: string) => `No hay recetas que coincidan con "${query}".`,
    minutes: (minutes: number) => `${minutes} min`,
    openRecipe: (title: string) => `Ver receta ${title}`,
    detailsSeparator: ' · ',
  },
  recipeDetail: {
    notFound: 'No encontramos esta receta. Es posible que se haya eliminado.',
    servings: 'Porciones',
    fewerServings: 'Menos porciones',
    moreServings: 'Más porciones',
    servingsValue: (servings: number) => `${servings} ${servings === 1 ? 'porción' : 'porciones'}`,
    decrease: '−',
    increase: '+',
    ingredients: 'Ingredientes',
    steps: 'Preparación',
    ingredientWithUnit: (amount: string, name: string) => `${amount} de ${name}`,
    ingredientCount: (amount: string, name: string) => `${amount} ${name}`,
    stepNumber: (position: number) => `Paso ${position}`,
    ingredientLine: (text: string) => `• ${text}`,
    ingredientNote: (note: string) => `(${note})`,
  },
  menu: {
    title: 'Menú semanal',
    empty: 'Aquí planearás la comida de cada día de la semana.',
  },
  groceryList: {
    title: 'Lista de compras',
    empty: 'Tu lista se armará sola a partir del menú semanal.',
  },
  settings: {
    title: 'Ajustes',
    empty: 'Aquí podrás cambiar tus preferencias.',
  },
  /** Unit labels by code (decision 0012): `one` for a quantity of 1, `other` otherwise. */
  units: {
    g: { one: 'g', other: 'g' },
    kg: { one: 'kg', other: 'kg' },
    ml: { one: 'ml', other: 'ml' },
    l: { one: 'l', other: 'l' },
    cup: { one: 'taza', other: 'tazas' },
    tbsp: { one: 'cucharada', other: 'cucharadas' },
    tsp: { one: 'cucharadita', other: 'cucharaditas' },
    piece: { one: 'pieza', other: 'piezas' },
    clove: { one: 'diente', other: 'dientes' },
    stick: { one: 'raja', other: 'rajas' },
    slice: { one: 'rebanada', other: 'rebanadas' },
    can: { one: 'lata', other: 'latas' },
    pinch: { one: 'pizca', other: 'pizcas' },
  },
} as const;

export type Strings = typeof es;
