import {
  CreateEntityRequest,
  Entity,
  EntityFormValues,
  PatchEntityRequest,
} from '../../types/entity';

export const emptyEntityForm = (): EntityFormValues => ({
  name: '',
  score: '0',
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
  score: String(entity.score),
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

const sameValue = (left: unknown, right: unknown) => left === right;

export const formToPatchPayload = (
  original: Entity,
  form: EntityFormValues,
): PatchEntityRequest => {
  const next = formToWritePayload(form);
  const patch: PatchEntityRequest = {};

  if (!sameValue(next.name, original.name)) {
    patch.name = next.name;
  }
  if (!sameValue(next.score, original.score)) {
    patch.score = next.score;
  }
  if (!sameValue(next.description, original.description ?? null)) {
    patch.description = next.description;
  }
  if (!sameValue(next.active, original.active)) {
    patch.active = next.active;
  }
  if (!sameValue(next.status, original.status)) {
    patch.status = next.status;
  }
  if (!sameValue(next.dueDate, original.dueDate ?? null)) {
    patch.dueDate = next.dueDate;
  }

  const nextPhone = next.contact.phone ?? null;
  const originalPhone = original.contact.phone ?? null;
  if (
    !sameValue(next.contact.email, original.contact.email) ||
    !sameValue(nextPhone, originalPhone)
  ) {
    patch.contact = {
      email: next.contact.email,
      phone: nextPhone,
    };
  }

  return patch;
};

export const isEmptyPatch = (patch: PatchEntityRequest) =>
  Object.keys(patch).length === 0;

export const isFormDirty = (
  current: EntityFormValues,
  original: EntityFormValues,
) =>
  JSON.stringify(formToWritePayload(current)) !==
  JSON.stringify(formToWritePayload(original));

