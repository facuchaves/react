import React from 'react';
import {act, render, renderHook, screen} from '@testing-library/react';
import {Form, useForm} from './useForm';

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

test('uses the default validator when none is provided', () => {
  const {result} = renderHook(() => useForm({q: ''}, true));

  act(() => {
    result.current.handleInputChange({
      target: {name: 'q', value: 'abc'},
    } as any);
  });

  expect(result.current.values.q).toBe('abc');
});

test('validates on change only when enabled', () => {
  const validate = vi.fn();
  const {result} = renderHook(() => useForm({q: ''}, false, validate));

  act(() => {
    result.current.handleInputChange({
      target: {name: 'q', value: 'abc'},
    } as any);
  });

  expect(validate).not.toHaveBeenCalled();
});

test('renders a form with its children', () => {
  render(
    <Form data-testid="shared_form_id">
      <button type="submit">Save</button>
    </Form>,
  );

  expect(screen.getByTestId('shared_form_id')).toBeInTheDocument();
  expect(screen.getByText('Save')).toBeInTheDocument();
});

