import axios from 'axios';
import {act, renderHook, waitFor} from '@testing-library/react';
import useEntity from './useEntity';
import {getEntity} from '../services/entityService';

vi.mock('../services/entityService');

beforeEach(() => {
  vi.clearAllMocks();
});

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

const axiosStatusError = (status: number) => {
  const error = new axios.AxiosError('fail');
  error.response = {
    data: {},
    status,
    statusText: 'Error',
    headers: {},
    config: {} as any,
  };
  return error;
};

test('loads one entity', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  const {result} = renderHook(() => useEntity(2));

  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.entity).toEqual(entity);
  expect(result.current.notFound).toBe(false);

  act(() => {
    result.current.setEntity({...entity, name: 'Actualizada'});
  });
  expect(result.current.entity?.name).toBe('Actualizada');
});

test('marks a missing entity as not found', async () => {
  vi.mocked(getEntity).mockRejectedValue(axiosStatusError(404));
  const {result} = renderHook(() => useEntity(99));

  await waitFor(() => expect(result.current.notFound).toBe(true));
  expect(result.current.error).toBe(true);
});

test('marks an error when the entity cannot be loaded', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  const {result} = renderHook(() => useEntity(99));

  await waitFor(() => expect(result.current.error).toBe(true));
  expect(result.current.notFound).toBe(false);
});

test('marks an invalid id as not found', async () => {
  const {result} = renderHook(() => useEntity(Number.NaN));

  await waitFor(() => expect(result.current.notFound).toBe(true));
  expect(getEntity).not.toHaveBeenCalled();
});
