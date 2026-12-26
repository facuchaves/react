import {useEffect} from 'react';
import {
  EntityStatus,
  getAll,
  setListQuery,
} from '../features/entity/entitySlice';
import {useEntityDispatch, useEntitySelector} from './reactReduxHooks';
import {ListEntitiesQuery} from '../types/entity';

const useEntities = () => {
  const {status, entities, total, page, limit, query} = useEntitySelector(
    (state) => state.entity,
  );
  const dispatch = useEntityDispatch();
  const loading = [EntityStatus.IDLE, EntityStatus.LOADING].includes(status);

  useEffect(() => {
    if (EntityStatus.IDLE === status) {
      dispatch(getAll(query));
    }
  }, [dispatch, query, status]);

  const updateQuery = (nextQuery: ListEntitiesQuery) => {
    dispatch(setListQuery(nextQuery));
  };

  return {
    status,
    loading,
    entities,
    total,
    page,
    limit,
    query,
    dispatch,
    updateQuery,
  };
};

export default useEntities;
