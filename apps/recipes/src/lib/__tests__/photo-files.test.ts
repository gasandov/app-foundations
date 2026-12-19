import { fitWithin, isInFolder, webPhotoKey } from '../photo-files';

describe('fitWithin', () => {
  it('shrinks a landscape photo to the longest side', () => {
    expect(fitWithin(4032, 3024, 1200)).toEqual({ width: 1200, height: 900 });
  });

  it('shrinks a portrait photo to the longest side', () => {
    expect(fitWithin(3024, 4032, 1200)).toEqual({ width: 900, height: 1200 });
  });

  it('keeps a photo that already fits', () => {
    expect(fitWithin(800, 600, 1200)).toEqual({ width: 800, height: 600 });
  });

  it('never returns a side of zero', () => {
    expect(fitWithin(10000, 1, 1200)).toEqual({ width: 1200, height: 1 });
  });
});

describe('isInFolder', () => {
  const folder = 'file:///data/user/0/app/files/photos/';

  it('accepts a file inside the folder', () => {
    expect(isInFolder(`${folder}abc.jpg`, folder)).toBe(true);
    expect(isInFolder(`${folder}abc.jpg`, folder.slice(0, -1))).toBe(true);
  });

  it('rejects the folder itself, a sibling folder and other URIs', () => {
    expect(isInFolder(folder, folder)).toBe(false);
    expect(isInFolder('file:///data/user/0/app/files/photos-old/abc.jpg', folder)).toBe(false);
    expect(isInFolder('file:///cache/ImagePicker/abc.jpg', folder)).toBe(false);
    expect(isInFolder('', folder)).toBe(false);
  });
});

describe('webPhotoKey', () => {
  it('reads the key of a web photo URI', () => {
    expect(webPhotoKey('idb:3f2b')).toBe('3f2b');
  });

  it('rejects other URIs and an empty key', () => {
    expect(webPhotoKey('idb:')).toBeUndefined();
    expect(webPhotoKey('blob:http://localhost/3f2b')).toBeUndefined();
    expect(webPhotoKey('')).toBeUndefined();
  });
});
