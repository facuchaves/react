import {configureStore} from '@reduxjs/toolkit';
import reducer, {
  createEntity,
  deleteEntity,
  EntityStatus,
  getAll,
  setListQuery,
} from './entitySlice';
import * as entityService from '../../services/entityService';

vi.mock('../../services/entityService');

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

const makeStore = () =>
  configureStore({
    reducer: {entity: reducer},
  });

test('loads entities from the API', async () => {
  vi.mocked(entityService.getEntities).mockResolvedValue(listResponse);
  const store = makeStore();

  await store.dispatch(getAll());

  expect(store.getState().entity.status).toBe(EntityStatus.SUCCESS);
  expect(store.getState().entity.entities).toEqual([entity]);
  expect(store.getState().entity.total).toBe(1);
});

test('marks the list as error when the API fails', async () => {
  vi.mocked(entityService.getEntities).mockRejectedValue(new Error('down'));
  const store = makeStore();

  await store.dispatch(getAll());

  expect(store.getState().entity.status).toBe(EntityStatus.ERROR);
});

test('stores a new list query', () => {
  const store = makeStore();
  store.dispatch(setListQuery({q: 'B', page: 2}));

  expect(store.getState().entity.query).toEqual(
    expect.objectContaining({q: 'B', page: 2}),
  );
  expect(store.getState().entity.status).toBe(EntityStatus.IDLE);
});

test('creates an entity and reloads the list', async () => {
  vi.mocked(entityService.createEntity).mockResolvedValue(entity);
  vi.mocked(entityService.getEntities).mockResolvedValue(listResponse);
  const store = makeStore();

  await store.dispatch(
    createEntity({
      name: 'B',
      score: 10,
      description: null,
      active: true,
      status: 'DRAFT',
      dueDate: null,
      contact: {email: 'b@example.com', phone: null},
    }),
  );

  expect(store.getState().entity.entities).toEqual([entity]);
});

test('returns API messages when create fails', async () => {
  vi.mocked(entityService.createEntity).mockRejectedValue(new Error('invalid'));
  const store = makeStore();

  const result = await store.dispatch(
    createEntity({
      name: 'B',
      score: 10,
      description: null,
      active: true,
      status: 'DRAFT',
      dueDate: null,
      contact: {email: 'b@example.com', phone: null},
    }),
  );

  expect(result.payload).toEqual(['invalid']);
});

test('returns API messages when delete fails', async () => {
  vi.mocked(entityService.deleteEntity).mockRejectedValue(new Error('gone'));
  const store = makeStore();

  const result = await store.dispatch(deleteEntity(2));

  expect(result.payload).toEqual(['gone']);
});

test('deletes an entity and reloads the list', async () => {
  vi.mocked(entityService.deleteEntity).mockResolvedValue();
  vi.mocked(entityService.getEntities).mockResolvedValue({
    items: [],
    total: 0,
    page: 1,
    limit: 10,
  });
  const store = makeStore();

  await store.dispatch(deleteEntity(2));

  expect(store.getState().entity.entities).toEqual([]);
});
