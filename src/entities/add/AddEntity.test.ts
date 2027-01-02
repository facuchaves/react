import {emptyEntityForm} from '../form/entityForm';
import {validateEntityField} from '../form/entityFormValidation';

test('Validate correct name', () => {
  expect(
    validateEntityField('name', {...emptyEntityForm(), name: 'Some Correct Name'}),
  ).toBeUndefined();
});

test('Validate empty name', () => {
  expect(validateEntityField('name', emptyEntityForm())).toBe(
    'entity.form.validations.required',
  );
});
