import {renderHook} from '@testing-library/react';
import useUnsavedChanges from './useUnsavedChanges';

test('registers beforeunload only while the form is dirty', () => {
  const add = vi.spyOn(window, 'addEventListener');
  const remove = vi.spyOn(window, 'removeEventListener');

  const {rerender, unmount} = renderHook(
    ({dirty}) => useUnsavedChanges(dirty),
    {initialProps: {dirty: false}},
  );

  expect(add).not.toHaveBeenCalledWith('beforeunload', expect.any(Function));

  rerender({dirty: true});
  expect(add).toHaveBeenCalledWith('beforeunload', expect.any(Function));

  const handler = add.mock.calls.find((call) => call[0] === 'beforeunload')?.[1] as (
    event: BeforeUnloadEvent,
  ) => void;
  const event = {preventDefault: vi.fn(), returnValue: 'keep'} as unknown as BeforeUnloadEvent;
  handler(event);
  expect(event.preventDefault).toHaveBeenCalled();
  expect(event.returnValue).toBe('');

  unmount();
  expect(remove).toHaveBeenCalledWith('beforeunload', handler);

  add.mockRestore();
  remove.mockRestore();
});
