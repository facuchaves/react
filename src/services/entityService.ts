import {apiClient} from './apiClient';
import {Entity} from '../types/entity';

interface ListEntitiesResponse {
  items: Entity[];
  total: number;
  page: number;
  limit: number;
}

const unwrapList = (data: Entity[] | ListEntitiesResponse): Entity[] => {
  if (Array.isArray(data)) {
    return data;
  }
  return data.items ?? [];
};

export const getEntities = async (): Promise<Entity[]> => {
  const response = await apiClient.get<Entity[] | ListEntitiesResponse>(
    '/api/resource',
  );
  return unwrapList(response.data);
};

export const getEntity = async (entityId: number): Promise<Entity> => {
  const response = await apiClient.get<Entity>(`/api/resource/${entityId}`);
  return response.data;
};

export const createEntity = async (
  entityToCreate: Omit<Entity, 'id' | 'imageUrl'>,
): Promise<Entity> => {
  const response = await apiClient.post<Entity>('/api/resource', entityToCreate);
  return response.data;
};

export const deleteEntity = async (entityId: number): Promise<void> => {
  await apiClient.delete(`/api/resource/${entityId}`);
};
