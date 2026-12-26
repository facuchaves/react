import {renderHook, waitFor} from '@testing-library/react';
import {useHydratedEntityForm} from './useHydratedEntityForm';
import {Entity} from '../../types/entity';

const entity: Entity = {
  id: 4,
  name: 'Detalle',
  score: 12,
  description: 'Texto',
  active: true,
  status: 'ACTIVE',
  dueDate: '2026-12-31',
  contact: {email: 'detalle@example.com', phone: null},
  imageUrl: null,
};

test('starts empty and hydrates from the entity', async () => {
  const {result, rerender} = renderHook(
    ({value}: {value: Entity | null}) => useHydratedEntityForm(value),
    {initialProps: {value: null as Entity | null}},
  );

  expect(result.current[0]).toBeNull();

  rerender({value: entity});

  await waitFor(() => expect(result.current[0]?.name).toBe('Detalle'));
  expect(result.current[0]?.contact.email).toBe('detalle@example.com');
});
