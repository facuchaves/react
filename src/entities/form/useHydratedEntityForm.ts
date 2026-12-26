import {Dispatch, SetStateAction, useEffect, useState} from 'react';
import {Entity, EntityFormValues} from '../../types/entity';
import {entityToForm} from './entityForm';

export const useHydratedEntityForm = (
  entity: Entity | null,
): [
  EntityFormValues | null,
  Dispatch<SetStateAction<EntityFormValues | null>>,
] => {
  const [form, setForm] = useState<EntityFormValues | null>(null);

  useEffect(() => {
    setForm(entity ? entityToForm(entity) : null);
  }, [entity]);

  return [form, setForm];
};
