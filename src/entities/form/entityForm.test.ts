import {emptyEntityForm, entityToForm, formToWritePayload} from './entityForm';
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
    score: 10,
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
    score: 8,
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
