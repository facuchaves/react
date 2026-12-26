import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import useEntity from '../../hooks/useEntity';
import Button from '@mui/material/Button';
import {useLocation} from 'wouter';
import i18n from 'i18next';
import Entity from '../../entities/view';
import EntityImagePanel from '../../entities/image/EntityImagePanel';
import constants from '../../constants/router.constants';
import EntityLoadState from '../EntityLoadState';

const EntityDiv = styled.div`
  width: '80%';
  padding: 20;
  display: 'inline';
  margin: '0 auto';
`;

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
        <EntityDiv>
          <Entity entity={entity} />
          <EntityImagePanel entity={entity} onChange={setEntity} />
          <Button
            sx={{mt: 2}}
            variant="contained"
            data-testid="open_edit_entity_button_id"
            onClick={() =>
              setLocation(`${constants.router.entity_prefix}${entity.id}/edit`)
            }>
            {i18n.t<string>('entity.edit.action')}
          </Button>
          <Button
            sx={{mt: 2, ml: 2}}
            variant="outlined"
            data-testid="open_patch_entity_button_id"
            onClick={() =>
              setLocation(`${constants.router.entity_prefix}${entity.id}/patch`)
            }>
            {i18n.t<string>('entity.patch.action')}
          </Button>
        </EntityDiv>
      ) : null}
    </EntityLoadState>
  );
};

EntityPage.propTypes = {
  id: PropTypes.string.isRequired,
};

export default EntityPage;
