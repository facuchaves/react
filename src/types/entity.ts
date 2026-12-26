export const ENTITY_STATUSES = ['DRAFT', 'ACTIVE', 'ARCHIVED'] as const;

export type EntityStatusValue = (typeof ENTITY_STATUSES)[number];

export interface EntityContact {
  email: string;
  phone?: string | null;
}

export interface Entity {
  id: number;
  name: string;
  score: number;
  description?: string | null;
  active: boolean;
  status: EntityStatusValue;
  dueDate?: string | null;
  contact: EntityContact;
  imageUrl?: string | null;
}

export type CreateEntityRequest = {
  name: string;
  score: number;
  description?: string | null;
  active: boolean;
  status: EntityStatusValue;
  dueDate?: string | null;
  contact: EntityContact;
};

export type ReplaceEntityRequest = CreateEntityRequest;

export type PatchEntityRequest = {
  name?: string;
  score?: number;
  description?: string | null;
  active?: boolean;
  status?: EntityStatusValue;
  dueDate?: string | null;
  contact?: Partial<EntityContact>;
};

export interface EntityFormValues {
  name: string;
  score: number;
  description: string;
  active: boolean;
  status: EntityStatusValue;
  dueDate: string;
  contact: {
    email: string;
    phone: string;
  };
}
