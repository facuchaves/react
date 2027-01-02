import React from 'react';
import {useLocation} from 'wouter';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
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
import {
  entityDetailPath,
  entityEditPath,
  entityPatchPath,
  withListOrigin,
} from '../navigation';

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
    <Box sx={{pb: {xs: 10, md: 2}}}>
      <Typography variant="h4" component="h1" sx={{mb: 2}}>
        {i18n.t<string>('sidebar.entities')}
      </Typography>
      <SearchForm query={query} onSearch={updateQuery} />

      {!loading && entities.length === 0 ? (
        <Typography
          data-testid="entities_empty_id"
          sx={{
            py: 6,
            textAlign: 'center',
            color: 'text.secondary',
          }}>
          {i18n.t<string>('entity.list.empty')}
        </Typography>
      ) : (
        <EntitiesTable
          entities={entities}
          loading={loading}
          onRowClick={(entity) => setLocation(entityDetailPath(entity.id))}
          onEdit={(entity) =>
            setLocation(withListOrigin(entityEditPath(entity.id)))
          }
          onPatch={(entity) =>
            setLocation(withListOrigin(entityPatchPath(entity.id)))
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
    </Box>
  );
};

export default EntitiesList;
