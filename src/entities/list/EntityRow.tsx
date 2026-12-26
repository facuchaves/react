import React from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import TuneIcon from '@mui/icons-material/Tune';
import i18n from 'i18next';
import {Entity} from '../../types/entity';

type Props = {
  entity: Entity;
  onClick: (entity: Entity) => void;
  onEdit: (entity: Entity) => void;
  onPatch: (entity: Entity) => void;
  onDelete: (entity: Entity) => void;
};

const EntityRow = ({entity, onClick, onEdit, onPatch, onDelete}: Props) => (
  <TableRow key={entity.id} data-testid={`table-row-entity-id-${entity.id}`}>
    <TableCell
      sx={{cursor: 'pointer'}}
      data-testid={`row-entity-name-${entity.id}`}
      onClick={() => onClick(entity)}>
      {entity.imageUrl ? (
        <img
          src={entity.imageUrl}
          alt=""
          data-testid={`row-entity-image-${entity.id}`}
          style={{width: 32, height: 32, objectFit: 'cover', marginRight: 8}}
        />
      ) : null}
      {entity.name}
    </TableCell>
    <TableCell>{entity.score}</TableCell>
    <TableCell>{entity.status}</TableCell>
    <TableCell>
      {entity.active ? i18n.t<string>('common.yes') : i18n.t<string>('common.no')}
    </TableCell>
    <TableCell>{entity.dueDate || '-'}</TableCell>
    <TableCell>{entity.contact.email}</TableCell>
    <TableCell>
      <EditIcon
        data-testid={`button-edit-entity-id-${entity.id}`}
        sx={{cursor: 'pointer'}}
        onClick={() => onEdit(entity)}
      />
      <TuneIcon
        data-testid={`button-patch-entity-id-${entity.id}`}
        sx={{cursor: 'pointer'}}
        onClick={() => onPatch(entity)}
      />
      <DeleteIcon
        sx={{cursor: 'pointer'}}
        data-testid={`button-delete-entity-id-${entity.id}`}
        onClick={() => onDelete(entity)}
      />
    </TableCell>
  </TableRow>
);

export default EntityRow;
