import {useEffect, useMemo, useRef, useState} from 'react';
import {EntityFormValues} from '../../types/entity';
import {mapApiErrorToFields} from '../../services/apiFieldErrors';
import {
  ENTITY_FORM_FIELDS,
  EntityFormField,
  EntityFormFieldErrors,
  EntityFormTouchedFields,
  allEntityFormFieldsTouched,
  refreshActiveFieldErrors,
  validateEntityField,
  validateEntityForm,
} from './entityFormValidation';

const withFieldError = (
  errors: EntityFormFieldErrors,
  field: EntityFormField,
  error?: string,
): EntityFormFieldErrors => {
  const next = {...errors};
  if (error) {
    next[field] = error;
    return next;
  }
  delete next[field];
  return next;
};

export const useEntityFormValidation = (
  form: EntityFormValues | null,
  translate: (key: string) => string,
) => {
  const formRef = useRef(form);
  formRef.current = form;
  const touchedFieldsRef = useRef<EntityFormTouchedFields>({});
  const [visibleLocalErrors, setVisibleLocalErrors] =
    useState<EntityFormFieldErrors>({});
  const [apiFieldErrors, setApiFieldErrors] = useState<EntityFormFieldErrors>({});
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const localErrors = useMemo(
    () => (form ? validateEntityForm(form) : {}),
    [form],
  );
  const isValid = Boolean(form) && Object.keys(localErrors).length === 0;

  useEffect(() => {
    if (!form) {
      return;
    }

    setVisibleLocalErrors((current) =>
      refreshActiveFieldErrors(touchedFieldsRef.current, current, form),
    );
  }, [form]);

  const fieldErrors = useMemo(() => {
    const next: EntityFormFieldErrors = {};

    ENTITY_FORM_FIELDS.forEach((field) => {
      if (visibleLocalErrors[field]) {
        next[field] = translate(visibleLocalErrors[field] as string);
        return;
      }
      if (apiFieldErrors[field]) {
        next[field] = apiFieldErrors[field];
      }
    });

    return next;
  }, [apiFieldErrors, translate, visibleLocalErrors]);

  const touchField = (field: EntityFormField) => {
    const currentForm = formRef.current;
    if (!currentForm) {
      return;
    }

    touchedFieldsRef.current = {...touchedFieldsRef.current, [field]: true};
    setVisibleLocalErrors((current) =>
      withFieldError(current, field, validateEntityField(field, currentForm)),
    );
  };

  const touchAllFields = () => {
    const currentForm = formRef.current;
    touchedFieldsRef.current = allEntityFormFieldsTouched();
    setVisibleLocalErrors(currentForm ? validateEntityForm(currentForm) : {});
  };

  const clearApiFieldError = (field: EntityFormField) => {
    setApiFieldErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = {...current};
      delete next[field];
      return next;
    });
  };

  const applyApiError = (error: unknown) => {
    const mapped = mapApiErrorToFields(error);
    setApiFieldErrors(mapped.fieldErrors);
    setFormErrors(mapped.formErrors);
  };

  const clearFormErrors = () => {
    setFormErrors([]);
  };

  return {
    fieldErrors,
    formErrors,
    isValid,
    touchField,
    touchAllFields,
    clearApiFieldError,
    applyApiError,
    clearFormErrors,
    setFormErrors,
  };
};
