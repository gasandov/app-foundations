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
} as const;

export type Strings = typeof es;
