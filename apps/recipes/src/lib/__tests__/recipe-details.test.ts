import { recipeDetails } from '../recipe-details';

describe('recipeDetails', () => {
  it('joins cuisine, course and total time', () => {
    expect(
      recipeDetails({
        cuisine: 'Mexicana',
        course: 'Guarnición',
        prepMinutes: 10,
        cookMinutes: 25,
      }),
    ).toBe('Mexicana · Guarnición · 35 min');
  });

  it('leaves out empty parts', () => {
    expect(
      recipeDetails({ cuisine: '', course: 'Postre', prepMinutes: null, cookMinutes: null }),
    ).toBe('Postre');
    expect(recipeDetails({ cuisine: '', course: '', prepMinutes: 0, cookMinutes: 0 })).toBe('');
  });
});
