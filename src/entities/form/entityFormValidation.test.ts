import {emptyEntityForm} from './entityForm';
import {
  allEntityFormFieldsTouched,
  isEntityFormValid,
  refreshActiveFieldErrors,
  validateEntityField,
  validateEntityForm,
} from './entityFormValidation';
import {EntityFormValues} from '../../types/entity';

const validForm = (): EntityFormValues => ({
  ...emptyEntityForm(),
  name: 'Ana',
  contact: {email: 'ana@example.com', phone: ''},
});

test('accepts a complete valid form', () => {
  expect(validateEntityForm(validForm())).toEqual({});
  expect(isEntityFormValid(validForm())).toBe(true);
});

test('requires name and email', () => {
  expect(validateEntityForm(emptyEntityForm())).toEqual({
    name: 'entity.form.validations.required',
    email: 'entity.form.validations.required',
  });
});

test('rejects an invalid email format', () => {
  expect(
    validateEntityField('email', {
      ...validForm(),
      contact: {email: 'not-an-email', phone: ''},
    }),
  ).toBe('entity.form.validations.email');
});

test('rejects score outside 0-100 and non integers', () => {
  expect(validateEntityField('score', {...validForm(), score: ''})).toBe(
    'entity.form.validations.required',
  );
  expect(validateEntityField('score', {...validForm(), score: '10.5'})).toBe(
    'entity.form.validations.scoreInteger',
  );
  expect(validateEntityField('score', {...validForm(), score: '-1'})).toBe(
    'entity.form.validations.scoreRange',
  );
  expect(validateEntityField('score', {...validForm(), score: '101'})).toBe(
    'entity.form.validations.scoreRange',
  );
  expect(validateEntityField('score', {...validForm(), score: '0'})).toBeUndefined();
  expect(validateEntityField('score', {...validForm(), score: '100'})).toBeUndefined();
});

test('rejects a long description and an invalid due date', () => {
  expect(
    validateEntityField('description', {
      ...validForm(),
      description: 'x'.repeat(501),
    }),
  ).toBe('entity.form.validations.descriptionMax');
  expect(
    validateEntityField('dueDate', {...validForm(), dueDate: '2026-13-40'}),
  ).toBe('entity.form.validations.dueDate');
  expect(
    validateEntityField('dueDate', {...validForm(), dueDate: '31-12-2026'}),
  ).toBe('entity.form.validations.dueDate');
  expect(
    validateEntityField('dueDate', {...validForm(), dueDate: '2026-12-31'}),
  ).toBeUndefined();
});

test('refreshes visible or already checked field errors', () => {
  const visible = {email: 'entity.form.validations.email'};
  expect(refreshActiveFieldErrors({}, {}, validForm())).toEqual({});
  expect(allEntityFormFieldsTouched().email).toBe(true);
  expect(
    refreshActiveFieldErrors({}, visible, {
      ...validForm(),
      contact: {email: 'bad-email', phone: ''},
    }),
  ).toBe(visible);
  expect(
    refreshActiveFieldErrors({}, visible, {
      ...validForm(),
      contact: {email: '', phone: ''},
    }),
  ).toEqual({email: 'entity.form.validations.required'});
  expect(refreshActiveFieldErrors({}, visible, validForm())).toEqual({});
  expect(
    refreshActiveFieldErrors({name: true}, {}, {...validForm(), name: ''}),
  ).toEqual({name: 'entity.form.validations.required'});
});

test('rejects an unknown status and a non boolean active flag', () => {
  expect(
    validateEntityField('status', {
      ...validForm(),
      status: 'UNKNOWN' as EntityFormValues['status'],
    }),
  ).toBe('entity.form.validations.status');
  expect(
    validateEntityField('active', {
      ...validForm(),
      active: 'yes' as unknown as boolean,
    }),
  ).toBe('entity.form.validations.required');
});
