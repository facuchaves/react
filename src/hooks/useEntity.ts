import {useEffect, useState} from 'react';
import {getEntity} from '../services/entityService';
import {Entity} from '../types/entity';

const useEntity = (entityId: number) => {
  const [state, setState] = useState<{
    loading: boolean;
    error: boolean;
    entity: Entity | null;
  }>({
    loading: true,
    error: false,
    entity: null,
  });

  const setEntity = (entity: Entity) => {
    setState({loading: false, error: false, entity});
  };

  useEffect(() => {
    getEntity(entityId)
      .then((entityRes) => {
        setState({loading: false, error: false, entity: entityRes});
      })
      .catch(() => {
        setState({loading: false, error: true, entity: null});
      });
  }, [entityId]);

  return {...state, setEntity};
};

export default useEntity;
