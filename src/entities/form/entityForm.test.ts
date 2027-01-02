import {
  emptyEntityForm,
  entityToForm,
  formToPatchPayload,
  formToWritePayload,
  isEmptyPatch,
  isFormDirty,
} from './entityForm';
import {Entity} from '../../types/entity';

const entity: Entity = {
  id: 2,
  name: 'B',
  score: 10,
  description: null,
  active: true,
  status: 'DRAFT',
  dueDate: null,
  contact: {email: 'b@example.com', phone: null},
  imageUrl: null,
};

test('maps an entity into form values', () => {
  expect(entityToForm(entity)).toEqual({
    name: 'B',
    score: '10',
    description: '',
    active: true,
    status: 'DRAFT',
    dueDate: '',
    contact: {email: 'b@example.com', phone: ''},
  });
});

test('builds a write payload without id', () => {
  const payload = formToWritePayload({
    ...emptyEntityForm(),
    name: 'Nueva',
    score: '8',
    contact: {email: 'nueva@example.com', phone: ''},
  });

  expect(payload).toEqual({
    name: 'Nueva',
    score: 8,
    description: null,
    active: true,
    status: 'DRAFT',
    dueDate: null,
    contact: {email: 'nueva@example.com', phone: null},
  });
  expect(payload).not.toHaveProperty('id');
});

test('builds a patch with only changed fields', () => {
  const patch = formToPatchPayload(entity, {
    ...entityToForm(entity),
    score: '11',
  });

  expect(patch).toEqual({score: 11});
  expect(patch).not.toHaveProperty('id');
  expect(isEmptyPatch(patch)).toBe(false);
});

test('returns an empty patch when nothing changed', () => {
  expect(isEmptyPatch(formToPatchPayload(entity, entityToForm(entity)))).toBe(
    true,
  );
});

test('detects dirty form values', () => {
  expect(isFormDirty(entityToForm(entity), entityToForm(entity))).toBe(false);
  expect(
    isFormDirty({...entityToForm(entity), name: 'Otro'}, entityToForm(entity)),
  ).toBe(true);
});

test('patches remaining scalar fields when they change', () => {
  const patch = formToPatchPayload(entity, {
    ...entityToForm(entity),
    name: 'Otro',
    description: 'nuevo',
    active: false,
    status: 'ACTIVE',
    dueDate: '2026-01-01',
  });

  expect(patch).toEqual({
    name: 'Otro',
    description: 'nuevo',
    active: false,
    status: 'ACTIVE',
    dueDate: '2026-01-01',
  });
});

test('patches contact when email or phone changes', () => {
  const patch = formToPatchPayload(entity, {
    ...entityToForm(entity),
    contact: {email: 'nuevo@example.com', phone: '123'},
  });

  expect(patch).toEqual({
    contact: {email: 'nuevo@example.com', phone: '123'},
  });
});
