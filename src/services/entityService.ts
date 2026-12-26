import {apiClient} from './apiClient';
import {
  CreateEntityRequest,
  Entity,
  ListEntitiesQuery,
  ListEntitiesResponse,
  PatchEntityRequest,
  ReplaceEntityRequest,
} from '../types/entity';

const toListResponse = (
  data: Entity[] | ListEntitiesResponse,
): ListEntitiesResponse => {
  if (Array.isArray(data)) {
    return {
      items: data,
      total: data.length,
      page: 1,
      limit: data.length || 10,
    };
  }

  return {
    items: data.items ?? [],
    total: data.total ?? 0,
    page: data.page ?? 1,
    limit: data.limit ?? 10,
  };
};

export const getEntities = async (
  query: ListEntitiesQuery = {},
): Promise<ListEntitiesResponse> => {
  const response = await apiClient.get<Entity[] | ListEntitiesResponse>(
    '/api/resource',
    {params: query},
  );
  return toListResponse(response.data);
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
