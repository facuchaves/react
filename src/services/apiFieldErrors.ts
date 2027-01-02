import {getApiErrorMessages} from './apiError';
import {
  EntityFormField,
  EntityFormFieldErrors,
} from '../entities/form/entityFormValidation';

const FIELD_PREFIXES: Array<[string, EntityFormField]> = [
  ['contact.email', 'email'],
  ['contact.phone', 'phone'],
  ['description', 'description'],
  ['dueDate', 'dueDate'],
  ['status', 'status'],
  ['active', 'active'],
  ['score', 'score'],
  ['email', 'email'],
  ['phone', 'phone'],
  ['name', 'name'],
];

export type MappedApiErrors = {
  fieldErrors: EntityFormFieldErrors;
  formErrors: string[];
};

export const readApiErrorMessages = (error: unknown): string[] => {
  if (Array.isArray(error)) {
    return error.map(String).filter(Boolean);
  }
  return getApiErrorMessages(error);
};

export const fieldFromApiMessage = (
  message: string,
): EntityFormField | undefined => {
  const match = FIELD_PREFIXES.find(
    ([prefix]) =>
      message === prefix ||
      message.startsWith(`${prefix} `) ||
      message.startsWith(`${prefix}.`),
  );
  return match?.[1];
};

export const mapApiMessagesToFields = (messages: string[]): MappedApiErrors => {
  const fieldErrors: EntityFormFieldErrors = {};
  const formErrors: string[] = [];

  messages.forEach((message) => {
    const field = fieldFromApiMessage(message);
    if (!field) {
      formErrors.push(message);
      return;
    }
    if (!fieldErrors[field]) {
      fieldErrors[field] = message;
    }
  });

  return {fieldErrors, formErrors};
};

export const mapApiErrorToFields = (error: unknown): MappedApiErrors =>
  mapApiMessagesToFields(readApiErrorMessages(error));
