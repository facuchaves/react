import {apiClient} from './apiClient';
import {
  createEntity,
  deleteEntity,
  getEntities,
  getEntity,
  patchEntity,
  replaceEntity,
} from './entityService';

vi.mock('./apiClient', () => ({
  apiClient: {
    get: vi.fn(),
    post: vi.fn(),
    delete: vi.fn(),
    put: vi.fn(),
    patch: vi.fn(),
  },
}));

const mockedClient = vi.mocked(apiClient);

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

test('unwraps a paginated list', async () => {
  mockedClient.get.mockResolvedValue({
    data: {items: [entity], total: 1, page: 1, limit: 10},
  });

  await expect(getEntities()).resolves.toEqual([entity]);
});

test('returns an empty list when items are missing', async () => {
  mockedClient.get.mockResolvedValue({data: {total: 0, page: 1, limit: 10}});
  await expect(getEntities()).resolves.toEqual([]);
});

test('returns an array list as-is', async () => {
  mockedClient.get.mockResolvedValue({data: [entity]});
  await expect(getEntities()).resolves.toEqual([entity]);
});

test('loads one entity by numeric id', async () => {
  mockedClient.get.mockResolvedValue({data: entity});
  await expect(getEntity(2)).resolves.toEqual(entity);
  expect(mockedClient.get).toHaveBeenCalledWith('/api/resource/2');
});

test('creates without sending id', async () => {
  mockedClient.post.mockResolvedValue({data: entity});
  const payload = {
    name: 'B',
    score: 10,
    description: null,
    active: true,
    status: 'DRAFT' as const,
    dueDate: null,
    contact: {email: 'b@example.com', phone: null},
  };

  await createEntity(payload);
  expect(mockedClient.post).toHaveBeenCalledWith('/api/resource', payload);
});

test('replaces without sending id', async () => {
  mockedClient.put.mockResolvedValue({data: entity});
  const payload = {
    name: 'B',
    score: 10,
    description: null,
    active: true,
    status: 'DRAFT' as const,
    dueDate: null,
    contact: {email: 'b@example.com', phone: null},
  };

  await replaceEntity(2, payload);
  expect(mockedClient.put).toHaveBeenCalledWith('/api/resource/2', payload);
});

test('patches only the given fields', async () => {
  mockedClient.patch.mockResolvedValue({data: entity});
  await patchEntity(2, {score: 11});
  expect(mockedClient.patch).toHaveBeenCalledWith('/api/resource/2', {
    score: 11,
  });
});

test('deletes by id', async () => {
  mockedClient.delete.mockResolvedValue({});
  await deleteEntity(2);
  expect(mockedClient.delete).toHaveBeenCalledWith('/api/resource/2');
});
