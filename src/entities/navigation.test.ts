import {
  cancelEntityFormPath,
  entityDetailPath,
  entityEditPath,
  entityPatchPath,
  isFromList,
  withListOrigin,
} from './navigation';

test('builds entity paths and marks list origin', () => {
  expect(entityDetailPath(4)).toBe('/entity/4');
  expect(entityEditPath(4)).toBe('/entity/4/edit');
  expect(entityPatchPath(4)).toBe('/entity/4/patch');
  expect(withListOrigin('/entity/4/edit')).toBe('/entity/4/edit?from=list');
});

test('reads the list origin from the query string', () => {
  expect(isFromList('?from=list')).toBe(true);
  expect(isFromList('')).toBe(false);
  expect(isFromList('?from=detail')).toBe(false);
});

test('returns cancel to the list or the detail', () => {
  expect(cancelEntityFormPath(4, '?from=list')).toBe('/entities');
  expect(cancelEntityFormPath(4, '')).toBe('/entity/4');
});
