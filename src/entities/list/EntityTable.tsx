import React from 'react';
import Box from '@mui/material/Box';
import SkeletonRow from './SkeletonRow';
import EntityRow from './EntityRow';
import {Entity} from '../../types/entity';

type Props = {
  entities: Entity[];
  loading: boolean;
  onRowClick: (entity: Entity) => void;
  onEdit: (entity: Entity) => void;
  onPatch: (entity: Entity) => void;
  onDelete: (entity: Entity) => void;
};

const skeletonArray = [...Array(6).keys()];

const EntitiesTable = ({
  entities,
  loading,
  onRowClick,
  onEdit,
  onPatch,
  onDelete,
}: Props) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'},
      gap: 2,
    }}>
    {loading
      ? skeletonArray.map((skeletonElem: number) => (
          <SkeletonRow key={skeletonElem} />
        ))
      : entities.map((entity: Entity) => (
          <EntityRow
            key={entity.id}
            entity={entity}
            onClick={onRowClick}
            onEdit={onEdit}
            onPatch={onPatch}
            onDelete={onDelete}
          />
        ))}
  </Box>
);

export default EntitiesTable;
