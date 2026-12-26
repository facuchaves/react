let entities = [
  {
    id: 1,
    name: 'Dave Patrick',
    score: 10,
    description: 'Primera entidad',
    active: true,
    status: 'ACTIVE' as const,
    dueDate: '2026-12-31',
    contact: {email: 'dave@example.com', phone: '11111111'},
    imageUrl: null,
  },
  {
    id: 2,
    name: 'Peter Pretrelli',
    score: 20,
    description: null,
    active: false,
    status: 'DRAFT' as const,
    dueDate: null,
    contact: {email: 'peter@example.com', phone: null},
    imageUrl: null,
  },
  {
    id: 3,
    name: 'John Week',
    score: 30,
    description: 'Tercera entidad',
    active: true,
    status: 'ARCHIVED' as const,
    dueDate: '2026-01-15',
    contact: {email: 'john@example.com', phone: '22222222'},
    imageUrl: null,
  },
];

export const getEntities = async () => entities;

export const getEntity = async (entityId: number) =>
  entities.find((entity) => entity.id === entityId);

export const createEntity = async (entityToCreate: any) => {
  const created = {
    id: Date.now(),
    imageUrl: null,
    ...entityToCreate,
  };
  entities = [...entities, created];
  return created;
};

export const updateEntity = async (entityToUpdate: any) => {
  const {id, name, score} = entityToUpdate;
  const existingEntity = entities.find((entity) => entity.id === id);
  if (existingEntity) {
    existingEntity.name = name;
    existingEntity.score = score;
  }
};

export const deleteEntity = async (entityIdTodelete: number) => {
  entities = entities.filter((entity) => entity.id !== entityIdTodelete);
};
