import constants from '../constants/router.constants';

export const FROM_LIST_QUERY = 'from=list';

export const entityDetailPath = (id: number) =>
  `${constants.router.entity_prefix}${id}`;

export const entityEditPath = (id: number) => `${entityDetailPath(id)}/edit`;

export const entityPatchPath = (id: number) => `${entityDetailPath(id)}/patch`;

export const withListOrigin = (path: string) => `${path}?${FROM_LIST_QUERY}`;

export const isFromList = (search = window.location.search) =>
  new URLSearchParams(search).get('from') === 'list';

export const cancelEntityFormPath = (
  entityId: number,
  search = window.location.search,
) => (isFromList(search) ? constants.router.entities : entityDetailPath(entityId));
