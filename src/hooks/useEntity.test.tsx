import {act, renderHook, waitFor} from '@testing-library/react';
import useEntity from './useEntity';
import {getEntity} from '../services/entityService';

vi.mock('../services/entityService');

const entity = {
  id: 2,
  name: 'B',
  score: 10,
  description: null,
  active: true,
  status: 'DRAFT' as const,
  dueDate: null,
  contact: {email: 'b@example.com', phone: null},
  imageUrl: null,
};

test('loads one entity', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  const {result} = renderHook(() => useEntity(2));

  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.entity).toEqual(entity);

  act(() => {
    result.current.setEntity({...entity, name: 'Actualizada'});
  });
  expect(result.current.entity?.name).toBe('Actualizada');
});

test('marks an error when the entity cannot be loaded', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  const {result} = renderHook(() => useEntity(99));

  await waitFor(() => expect(result.current.error).toBe(true));
});
