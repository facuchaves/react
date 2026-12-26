import React from 'react';
import {useLocation} from 'wouter';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import constants from '../../constants/router.constants';
import {DeleteDialog} from '../delete';
import {deleteEntity, EntityStatus} from '../../features/entity/entitySlice';
import useEntities from '../../hooks/useEntities';
import EntitiesTable from './EntityTable';
import EntitiesError from './EntitiesError';
import EntitiesPagination from './EntitiesPagination';
import {AddEntityModal} from '../add';
import SuccessAlert from './SuccessAlert';
import OpenAddEntityModalButton from './OpenAddEntityModalButton';
import SearchForm from '../../components/SearchForm';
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

  const {
    status,
    loading,
    entities,
    total,
    page,
    limit,
    query,
    dispatch,
    updateQuery,
  } = useEntities();

  const [currentEntity, setCurrentEntity] = React.useState<Entity | null>(null);

  if (EntityStatus.ERROR === status) return <EntitiesError />;

  return (
    <>
      <SearchForm query={query} onSearch={updateQuery} />

      {!loading && entities.length === 0 ? (
        <Typography data-testid="entities_empty_id">
          {i18n.t<string>('entity.list.empty')}
        </Typography>
      ) : (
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
      )}

      <EntitiesPagination
        page={page}
        limit={limit}
        total={total}
        onPageChange={(nextPage) => updateQuery({page: nextPage})}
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
