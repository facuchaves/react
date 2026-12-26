import {act, renderHook} from '@testing-library/react';
import useLeaveGuard from './useLeaveGuard';

test('leaves immediately when the form is clean', () => {
  const onLeave = vi.fn();
  const {result} = renderHook(() => useLeaveGuard(false, onLeave));

  act(() => {
    result.current.requestLeave();
  });

  expect(onLeave).toHaveBeenCalledTimes(1);
  expect(result.current.open).toBe(false);
});

test('asks before leaving a dirty form', () => {
  const onLeave = vi.fn();
  const {result} = renderHook(() => useLeaveGuard(true, onLeave));

  act(() => {
    result.current.requestLeave();
  });
  expect(result.current.open).toBe(true);
  expect(onLeave).not.toHaveBeenCalled();

  act(() => {
    result.current.stay();
  });
  expect(result.current.open).toBe(false);

  act(() => {
    result.current.requestLeave();
    result.current.leave();
  });
  expect(onLeave).toHaveBeenCalledTimes(1);
});
