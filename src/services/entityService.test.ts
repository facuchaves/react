import {apiClient} from './apiClient';
import {
  createEntity,
  deleteEntity,
  getEntities,
  getEntity,
  deleteEntityImage,
  patchEntity,
  replaceEntity,
  uploadEntityImage,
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

const listResponse = {
  items: [entity],
  total: 1,
  page: 1,
  limit: 10,
};

test('returns a paginated list and sends query params', async () => {
  mockedClient.get.mockResolvedValue({data: listResponse});

  await expect(
    getEntities({page: 2, limit: 5, q: 'B', status: 'DRAFT', sort: 'score'}),
  ).resolves.toEqual(listResponse);
  expect(mockedClient.get).toHaveBeenCalledWith('/api/resource', {
    params: {page: 2, limit: 5, q: 'B', status: 'DRAFT', sort: 'score'},
  });
});

test('returns an empty list when items are missing', async () => {
  mockedClient.get.mockResolvedValue({data: {total: 0, page: 1, limit: 10}});
  await expect(getEntities()).resolves.toEqual({
    items: [],
    total: 0,
    page: 1,
    limit: 10,
  });
});

test('wraps an array list in the paginated contract', async () => {
  mockedClient.get.mockResolvedValue({data: [entity]});
  await expect(getEntities()).resolves.toEqual({
    items: [entity],
    total: 1,
    page: 1,
    limit: 1,
  });
});

test('uses a default limit for an empty array list', async () => {
  mockedClient.get.mockResolvedValue({data: []});
  await expect(getEntities()).resolves.toEqual({
    items: [],
    total: 0,
    page: 1,
    limit: 10,
  });
});

test('fills missing pagination fields from the API', async () => {
  mockedClient.get.mockResolvedValue({data: {items: [entity]}});
  await expect(getEntities()).resolves.toEqual({
    items: [entity],
    total: 0,
    page: 1,
    limit: 10,
  });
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

test('uploads an image as multipart file', async () => {
  mockedClient.post.mockClear();
  mockedClient.post.mockResolvedValue({
    data: {...entity, imageUrl: 'http://localhost:8080/uploads/entities/2/a.png'},
  });
  const file = new File(['img'], 'a.png', {type: 'image/png'});

  await expect(uploadEntityImage(2, file)).resolves.toEqual({
    ...entity,
    imageUrl: 'http://localhost:8080/uploads/entities/2/a.png',
  });

  const [, body] = mockedClient.post.mock.calls[0];
  expect(mockedClient.post.mock.calls[0][0]).toBe('/api/resource/2/image');
  expect(body).toBeInstanceOf(FormData);
  expect((body as FormData).get('file')).toBe(file);
});

test('deletes the entity image', async () => {
  mockedClient.delete.mockResolvedValue({data: entity});
  await expect(deleteEntityImage(2)).resolves.toEqual(entity);
  expect(mockedClient.delete).toHaveBeenCalledWith('/api/resource/2/image');
});
