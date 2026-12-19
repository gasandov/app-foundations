import { removeAt, replaceAt } from '../list-edit';

describe('replaceAt', () => {
  it('replaces only the item at the index', () => {
    expect(replaceAt(['a', 'b', 'c'], 1, 'x')).toEqual(['a', 'x', 'c']);
  });

  it('leaves the list unchanged when the index is out of range', () => {
    expect(replaceAt(['a'], 3, 'x')).toEqual(['a']);
  });

  it('does not change the original list', () => {
    const list = ['a', 'b'];
    replaceAt(list, 0, 'x');
    expect(list).toEqual(['a', 'b']);
  });
});

describe('removeAt', () => {
  it('removes the item at the index', () => {
    expect(removeAt(['a', 'b', 'c'], 0, '')).toEqual(['b', 'c']);
  });

  it('leaves one blank item when the last one is removed', () => {
    expect(removeAt(['a'], 0, '')).toEqual(['']);
  });
});
