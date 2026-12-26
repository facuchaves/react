import {act, renderHook} from '@testing-library/react';
import {useForm} from './useForm';

test('updates values and can reset the form', () => {
  const {result} = renderHook(() =>
    useForm({q: ''}, true, () => true),
  );

  act(() => {
    result.current.handleInputChange({
      target: {name: 'q', value: 'abc'},
    } as any);
  });
  expect(result.current.values.q).toBe('abc');

  act(() => {
    result.current.resetForm();
  });
  expect(result.current.values.q).toBe('');
});
