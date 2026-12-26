import React from 'react';
import {useLocation} from 'wouter';
import constants from '../../constants/router.constants';
import {DeleteDialog} from '../delete';
import {
  deleteEntity,
  EntityStatus,
} from '../../features/entity/entitySlice';
import useEntities from '../../hooks/useEntities';
import EntitiesTable from './EntityTable';
import EntitiesError from './EntitiesError';
import {AddEntityModal} from '../add';
import SuccessAlert from './SuccessAlert';
import OpenAddEntityModalButton from './OpenAddEntityModalButton';
import {Entity} from '../../types/entity';

const EntitiesList = () => {
  const [addEntityModalOpened, setAddEntityModalOpened] = React.useState(false);
  const openAddEntityModal = () => setAddEntityModalOpened(true);
  const closeAddEntityModal = () => setAddEntityModalOpened(false);

  const [successAlertOpened, setSuccessAlertOpened] = React.useState(false);
  const openSuccessAlert = () => setSuccessAlertOpened(true);
  const closeSuccessAlert = () => setSuccessAlertOpened(false);

  const [deleteEntityDialogOpened, setDeleteEntityDialogOpened] =
    React.useState(false);

  const openDeleteEntityDialog = () => setDeleteEntityDialogOpened(true);
  const closeDeleteEntityDialog = () => setDeleteEntityDialogOpened(false);

  const [, setLocation] = useLocation();

  const {status, entities, dispatch} = useEntities();
  const loading = [EntityStatus.IDLE, EntityStatus.LOADING].includes(status);

  const [currentEntity, setCurrentEntity] = React.useState<Entity | null>(null);

  if (EntityStatus.ERROR === status) return <EntitiesError />;

  return (
    <>
      <EntitiesTable
        entities={entities}
        loading={loading}
        onRowClick={(entity) =>
          setLocation(`${constants.router.entity_prefix}${entity.id}`)
        }
        onEdit={(entity) =>
          setLocation(`${constants.router.entity_prefix}${entity.id}/edit`)
        }
        onPatch={(entity) =>
          setLocation(`${constants.router.entity_prefix}${entity.id}/patch`)
        }
        onDelete={(entity) => {
          setCurrentEntity(entity);
          openDeleteEntityDialog();
        }}
      />

      <DeleteDialog
        open={deleteEntityDialogOpened}
        handleAgree={() => {
          if (currentEntity) {
            dispatch(deleteEntity(currentEntity.id));
          }
          closeDeleteEntityDialog();
        }}
        handleClose={() => closeDeleteEntityDialog()}
      />

      <OpenAddEntityModalButton onClick={openAddEntityModal} />

      <SuccessAlert open={successAlertOpened} onClose={closeSuccessAlert} />

      <AddEntityModal
        open={addEntityModalOpened}
        onClose={closeAddEntityModal}
        onSuccess={openSuccessAlert}
      />
    </>
  );
};

export default EntitiesList;
