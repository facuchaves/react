import {act, renderHook} from '@testing-library/react';
import {emptyEntityForm} from './entityForm';
import {useEntityFormValidation} from './useEntityFormValidation';
import {EntityFormValues} from '../../types/entity';

const translate = (key: string) => key;

const validForm = (): EntityFormValues => ({
  ...emptyEntityForm(),
  name: 'Ana',
  contact: {email: 'ana@example.com', phone: ''},
});

test('hides local errors until the field is blurred', () => {
  const {result, rerender} = renderHook(
    ({form}: {form: EntityFormValues}) => useEntityFormValidation(form, translate),
    {initialProps: {form: emptyEntityForm()}},
  );

  expect(result.current.fieldErrors).toEqual({});
  expect(result.current.isValid).toBe(false);

  act(() => {
    result.current.touchField('name');
  });
  expect(result.current.fieldErrors.name).toBe(
    'entity.form.validations.required',
  );

  rerender({
    form: {...emptyEntityForm(), name: 'Ana'},
  });
  expect(result.current.fieldErrors.name).toBeUndefined();
  expect(result.current.isValid).toBe(false);
});

test('clears a visible email error as soon as the value is corrected', () => {
  const {result, rerender} = renderHook(
    ({form}: {form: EntityFormValues}) => useEntityFormValidation(form, translate),
    {initialProps: {form: validForm()}},
  );

  rerender({
    form: {...validForm(), contact: {email: 'bad-email', phone: ''}},
  });
  expect(result.current.fieldErrors.email).toBeUndefined();
  expect(result.current.isValid).toBe(false);

  act(() => {
    result.current.touchField('email');
  });
  expect(result.current.fieldErrors.email).toBe(
    'entity.form.validations.email',
  );

  rerender({
    form: {...validForm(), contact: {email: '', phone: ''}},
  });
  expect(result.current.fieldErrors.email).toBe(
    'entity.form.validations.required',
  );

  rerender({form: validForm()});
  expect(result.current.fieldErrors.email).toBeUndefined();
  expect(result.current.isValid).toBe(true);
});

test('revalidates a checked field when a later edit deletes or invalidates it', () => {
  const {result, rerender} = renderHook(
    ({form}: {form: EntityFormValues}) => useEntityFormValidation(form, translate),
    {initialProps: {form: validForm()}},
  );

  rerender({
    form: {...validForm(), contact: {email: 'bad-email', phone: ''}},
  });
  expect(result.current.fieldErrors.email).toBeUndefined();
  act(() => {
    result.current.touchField('email');
  });
  rerender({form: validForm()});
  expect(result.current.fieldErrors.email).toBeUndefined();

  rerender({
    form: {...validForm(), contact: {email: '', phone: ''}},
  });
  expect(result.current.fieldErrors.email).toBe(
    'entity.form.validations.required',
  );
  expect(result.current.isValid).toBe(false);
});

test('revalidates a checked field on a later invalid change', () => {
  const {result, rerender} = renderHook(
    ({form}: {form: EntityFormValues}) => useEntityFormValidation(form, translate),
    {initialProps: {form: validForm()}},
  );

  act(() => {
    result.current.touchField('score');
  });
  expect(result.current.fieldErrors.score).toBeUndefined();

  rerender({form: {...validForm(), score: '101'}});
  expect(result.current.fieldErrors.score).toBe(
    'entity.form.validations.scoreRange',
  );
  expect(result.current.isValid).toBe(false);
});

test('keeps hydrated edit errors hidden until the first blur', () => {
  const {result, rerender} = renderHook(
    ({form}: {form: EntityFormValues | null}) =>
      useEntityFormValidation(form, translate),
    {initialProps: {form: null as EntityFormValues | null}},
  );

  rerender({form: validForm()});
  expect(result.current.fieldErrors).toEqual({});

  rerender({form: {...validForm(), name: ''}});
  expect(result.current.fieldErrors.name).toBeUndefined();
  expect(result.current.isValid).toBe(false);

  act(() => {
    result.current.touchField('name');
  });
  expect(result.current.fieldErrors.name).toBe(
    'entity.form.validations.required',
  );

  rerender({form: validForm()});
  expect(result.current.fieldErrors.name).toBeUndefined();
  expect(result.current.isValid).toBe(true);
});

test('places API errors on the matching field', () => {
  const {result} = renderHook(() =>
    useEntityFormValidation(validForm(), translate),
  );

  act(() => {
    result.current.applyApiError(['score must not be greater than 100']);
  });

  expect(result.current.fieldErrors.score).toBe(
    'score must not be greater than 100',
  );
  expect(result.current.formErrors).toEqual([]);

  act(() => {
    result.current.clearApiFieldError('score');
  });
  expect(result.current.fieldErrors.score).toBeUndefined();
});

test('shows a form error when the API message cannot be mapped', () => {
  const {result} = renderHook(() =>
    useEntityFormValidation(validForm(), translate),
  );

  act(() => {
    result.current.applyApiError(new Error('network down'));
  });

  expect(result.current.formErrors).toEqual(['network down']);
});

test('treats a missing form as invalid', () => {
  const {result} = renderHook(() => useEntityFormValidation(null, translate));
  expect(result.current.isValid).toBe(false);

  act(() => {
    result.current.touchField('name');
    result.current.touchAllFields();
  });
  expect(result.current.fieldErrors).toEqual({});
});
