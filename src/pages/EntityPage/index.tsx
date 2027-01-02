import React from 'react';
import PropTypes from 'prop-types';
import useEntity from '../../hooks/useEntity';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import {useLocation} from 'wouter';
import i18n from 'i18next';
import Entity from '../../entities/view';
import EntityImagePanel from '../../entities/image/EntityImagePanel';
import constants from '../../constants/router.constants';
import EntityLoadState from '../EntityLoadState';
import {entityEditPath, entityPatchPath} from '../../entities/navigation';

const EntityPage = ({id}: {id: string}) => {
  const {loading, error, notFound, entity, setEntity} = useEntity(
    parseInt(id, 10),
  );
  const [, setLocation] = useLocation();

  return (
    <EntityLoadState
      loading={loading}
      error={error}
      notFound={notFound}
      ready={Boolean(entity)}>
      {entity ? (
        <Stack spacing={2}>
          <Button
            variant="outlined"
            data-testid="back_to_list_from_detail_id"
            onClick={() => setLocation(constants.router.entities)}
            sx={{alignSelf: 'flex-start'}}>
            {i18n.t<string>('common.backToList')}
          </Button>
          <Entity entity={entity} />
          <EntityImagePanel entity={entity} onChange={setEntity} />
          <Stack direction={{xs: 'column', sm: 'row'}} spacing={1.5}>
            <Button
              variant="contained"
              data-testid="open_edit_entity_button_id"
              onClick={() => setLocation(entityEditPath(entity.id))}>
              {i18n.t<string>('entity.edit.action')}
            </Button>
            <Button
              variant="outlined"
              data-testid="open_patch_entity_button_id"
              onClick={() => setLocation(entityPatchPath(entity.id))}>
              {i18n.t<string>('entity.patch.action')}
            </Button>
          </Stack>
        </Stack>
      ) : null}
    </EntityLoadState>
  );
};

EntityPage.propTypes = {
  id: PropTypes.string.isRequired,
};

export default EntityPage;
