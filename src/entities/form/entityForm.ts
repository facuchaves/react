import {
  CreateEntityRequest,
  Entity,
  EntityFormValues,
} from '../../types/entity';

export const emptyEntityForm = (): EntityFormValues => ({
  name: '',
  score: 0,
  description: '',
  active: true,
  status: 'DRAFT',
  dueDate: '',
  contact: {
    email: '',
    phone: '',
  },
});

export const entityToForm = (entity: Entity): EntityFormValues => ({
  name: entity.name,
  score: entity.score,
  description: entity.description ?? '',
  active: entity.active,
  status: entity.status,
  dueDate: entity.dueDate ?? '',
  contact: {
    email: entity.contact.email,
    phone: entity.contact.phone ?? '',
  },
});

export const formToWritePayload = (
  form: EntityFormValues,
): CreateEntityRequest => ({
  name: form.name,
  score: Number(form.score),
  description: form.description || null,
  active: form.active,
  status: form.status,
  dueDate: form.dueDate || null,
  contact: {
    email: form.contact.email,
    phone: form.contact.phone || null,
  },
});
