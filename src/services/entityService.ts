import {apiClient} from './apiClient';
import {
  CreateEntityRequest,
  Entity,
  PatchEntityRequest,
  ReplaceEntityRequest,
} from '../types/entity';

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
  entityToCreate: CreateEntityRequest,
): Promise<Entity> => {
  const response = await apiClient.post<Entity>('/api/resource', entityToCreate);
  return response.data;
};

export const replaceEntity = async (
  entityId: number,
  entityToReplace: ReplaceEntityRequest,
): Promise<Entity> => {
  const response = await apiClient.put<Entity>(
    `/api/resource/${entityId}`,
    entityToReplace,
  );
  return response.data;
};

export const patchEntity = async (
  entityId: number,
  entityToPatch: PatchEntityRequest,
): Promise<Entity> => {
  const response = await apiClient.patch<Entity>(
    `/api/resource/${entityId}`,
    entityToPatch,
  );
  return response.data;
};

export const deleteEntity = async (entityId: number): Promise<void> => {
  await apiClient.delete(`/api/resource/${entityId}`);
};

export const uploadEntityImage = async (
  entityId: number,
  file: File,
): Promise<Entity> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await apiClient.post<Entity>(
    `/api/resource/${entityId}/image`,
    formData,
  );
  return response.data;
};

export const deleteEntityImage = async (entityId: number): Promise<Entity> => {
  const response = await apiClient.delete<Entity>(
    `/api/resource/${entityId}/image`,
  );
  return response.data;
};
