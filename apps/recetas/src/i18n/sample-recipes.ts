import type { RecipeInput } from '@/store/recipes';

/**
 * Sample recipes added on first launch so the app isn't empty.
 * User-facing content, so it is written in Mexican Spanish.
 */
export const sampleRecipes: RecipeInput[] = [
  {
    title: 'Pasta con jitomate',
    description: 'Pasta sencilla con salsa de jitomate fresco, ajo y albahaca.',
    cuisine: 'Italiana',
    course: 'Plato fuerte',
    baseServings: 4,
    prepMinutes: 10,
    cookMinutes: 20,
    ingredients: [
      { quantity: 500, unit: 'g', ingredientName: 'pasta corta', note: '', scalable: true },
      { quantity: 6, unit: 'pieza', ingredientName: 'jitomate', note: 'maduro', scalable: true },
      { quantity: 2, unit: 'diente', ingredientName: 'ajo', note: 'picado', scalable: true },
      {
        quantity: 3,
        unit: 'cucharada',
        ingredientName: 'aceite de oliva',
        note: '',
        scalable: true,
      },
      { quantity: null, unit: '', ingredientName: 'sal', note: 'al gusto', scalable: false },
      { quantity: null, unit: '', ingredientName: 'albahaca', note: 'al gusto', scalable: false },
    ],
    steps: [
      'Cuece la pasta en agua con sal hasta que esté al dente.',
      'Pica los jitomates y sofríe el ajo en el aceite de oliva.',
      'Agrega los jitomates y cocina 10 minutos a fuego medio.',
      'Mezcla la pasta con la salsa y sirve con albahaca.',
    ],
  },
  {
    title: 'Arroz rojo',
    description: 'Arroz a la mexicana para acompañar cualquier comida.',
    cuisine: 'Mexicana',
    course: 'Guarnición',
    baseServings: 4,
    prepMinutes: 10,
    cookMinutes: 25,
    ingredients: [
      { quantity: 1, unit: 'taza', ingredientName: 'arroz', note: '', scalable: true },
      { quantity: 2, unit: 'pieza', ingredientName: 'jitomate', note: '', scalable: true },
      { quantity: 0.25, unit: 'pieza', ingredientName: 'cebolla', note: '', scalable: true },
      { quantity: 1, unit: 'diente', ingredientName: 'ajo', note: '', scalable: true },
      { quantity: 2, unit: 'taza', ingredientName: 'caldo de pollo', note: '', scalable: true },
      { quantity: 2, unit: 'cucharada', ingredientName: 'aceite', note: '', scalable: true },
      { quantity: null, unit: '', ingredientName: 'sal', note: 'al gusto', scalable: false },
    ],
    steps: [
      'Licúa los jitomates con la cebolla, el ajo y el caldo.',
      'Fríe el arroz en el aceite hasta que esté dorado.',
      'Vierte lo licuado, sazona con sal y deja hervir.',
      'Tapa y cocina a fuego bajo 20 minutos, hasta que se seque.',
    ],
  },
  {
    title: 'Arroz con leche',
    description: 'Postre tradicional con canela.',
    cuisine: 'Mexicana',
    course: 'Postre',
    baseServings: 6,
    prepMinutes: 5,
    cookMinutes: 40,
    ingredients: [
      { quantity: 1, unit: 'taza', ingredientName: 'arroz', note: '', scalable: true },
      { quantity: 1, unit: 'l', ingredientName: 'leche', note: '', scalable: true },
      { quantity: 2, unit: 'taza', ingredientName: 'agua', note: '', scalable: true },
      { quantity: 150, unit: 'g', ingredientName: 'azúcar', note: '', scalable: true },
      { quantity: 1, unit: 'raja', ingredientName: 'canela', note: '', scalable: true },
    ],
    steps: [
      'Cuece el arroz en el agua con la canela hasta que absorba el agua.',
      'Agrega la leche y el azúcar y cocina a fuego bajo, moviendo con frecuencia.',
      'Retira del fuego cuando espese y sirve tibio o frío.',
    ],
  },
];
