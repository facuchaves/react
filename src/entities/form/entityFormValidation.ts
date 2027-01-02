import {ENTITY_STATUSES, EntityFormValues} from '../../types/entity';

export const ENTITY_FORM_FIELDS = [
  'name',
  'score',
  'description',
  'active',
  'status',
  'dueDate',
  'email',
  'phone',
] as const;

export type EntityFormField = (typeof ENTITY_FORM_FIELDS)[number];

export type EntityFormFieldErrors = Partial<Record<EntityFormField, string>>;

export type EntityFormTouchedFields = Partial<Record<EntityFormField, true>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INTEGER_PATTERN = /^-?\d+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const DESCRIPTION_MAX_LENGTH = 500;
const SCORE_MIN = 0;
const SCORE_MAX = 100;

const isBlank = (value: string) => value.trim().length === 0;

const isValidEmail = (value: string) => EMAIL_PATTERN.test(value.trim());

const isIntegerScore = (value: string) => INTEGER_PATTERN.test(value.trim());

const isIsoDate = (value: string) => {
  if (!ISO_DATE_PATTERN.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

export const validateEntityField = (
  field: EntityFormField,
  form: EntityFormValues,
): string | undefined => {
  if (field === 'name' && isBlank(form.name)) {
    return 'entity.form.validations.required';
  }

  if (field === 'email') {
    if (isBlank(form.contact.email)) {
      return 'entity.form.validations.required';
    }
    if (!isValidEmail(form.contact.email)) {
      return 'entity.form.validations.email';
    }
  }

  if (field === 'score') {
    if (isBlank(form.score)) {
      return 'entity.form.validations.required';
    }
    if (!isIntegerScore(form.score)) {
      return 'entity.form.validations.scoreInteger';
    }
    const score = Number(form.score);
    if (score < SCORE_MIN || score > SCORE_MAX) {
      return 'entity.form.validations.scoreRange';
    }
  }

  if (
    field === 'description' &&
    form.description.length > DESCRIPTION_MAX_LENGTH
  ) {
    return 'entity.form.validations.descriptionMax';
  }

  if (field === 'dueDate' && form.dueDate && !isIsoDate(form.dueDate)) {
    return 'entity.form.validations.dueDate';
  }

  if (field === 'status' && !ENTITY_STATUSES.includes(form.status)) {
    return 'entity.form.validations.status';
  }

  if (field === 'active' && typeof form.active !== 'boolean') {
    return 'entity.form.validations.required';
  }

  return undefined;
};

export const validateEntityForm = (
  form: EntityFormValues,
): EntityFormFieldErrors => {
  const errors: EntityFormFieldErrors = {};

  ENTITY_FORM_FIELDS.forEach((field) => {
    const error = validateEntityField(field, form);
    if (error) {
      errors[field] = error;
    }
  });

  return errors;
};

export const isEntityFormValid = (form: EntityFormValues) =>
  Object.keys(validateEntityForm(form)).length === 0;

export const allEntityFormFieldsTouched = (): EntityFormTouchedFields => {
  const touched: EntityFormTouchedFields = {};
  ENTITY_FORM_FIELDS.forEach((field) => {
    touched[field] = true;
  });
  return touched;
};

export const refreshActiveFieldErrors = (
  touchedFields: EntityFormTouchedFields,
  visibleErrors: EntityFormFieldErrors,
  form: EntityFormValues,
): EntityFormFieldErrors => {
  let next = visibleErrors;
  let changed = false;

  ENTITY_FORM_FIELDS.forEach((field) => {
    if (!touchedFields[field] && !visibleErrors[field]) {
      return;
    }

    const error = validateEntityField(field, form);
    const currentError = visibleErrors[field];
    if (error === currentError || (!error && !currentError)) {
      return;
    }

    if (!changed) {
      next = {...visibleErrors};
      changed = true;
    }

    if (error) {
      next[field] = error;
      return;
    }

    delete next[field];
  });

  return changed ? next : visibleErrors;
};
