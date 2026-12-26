import {useEffect, useState} from 'react';
import {getHttpStatus} from '../services/apiError';
import {getEntity} from '../services/entityService';
import {Entity} from '../types/entity';

const isValidEntityId = (entityId: number) =>
  Number.isInteger(entityId) && entityId > 0;

const useEntity = (entityId: number) => {
  const [state, setState] = useState<{
    loading: boolean;
    error: boolean;
    notFound: boolean;
    entity: Entity | null;
  }>({
    loading: true,
    error: false,
    notFound: false,
    entity: null,
  });

  const setEntity = (entity: Entity) => {
    setState({loading: false, error: false, notFound: false, entity});
  };

  useEffect(() => {
    if (!isValidEntityId(entityId)) {
      setState({loading: false, error: true, notFound: true, entity: null});
      return;
    }

    getEntity(entityId)
      .then((entityRes) => {
        setState({
          loading: false,
          error: false,
          notFound: false,
          entity: entityRes,
        });
      })
      .catch((error) => {
        setState({
          loading: false,
          error: true,
          notFound: getHttpStatus(error) === 404,
          entity: null,
        });
      });
  }, [entityId]);

  return {...state, setEntity};
};

export default useEntity;
