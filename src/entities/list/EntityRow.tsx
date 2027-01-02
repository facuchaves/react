import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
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
  <Card
    variant="outlined"
    data-testid={`table-row-entity-id-${entity.id}`}
    sx={{height: '100%'}}>
    <CardContent>
      <Stack spacing={1.5}>
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          data-testid={`row-entity-name-${entity.id}`}
          onClick={() => onClick(entity)}
          sx={{cursor: 'pointer'}}>
          {entity.imageUrl ? (
            <Box
              component="img"
              src={entity.imageUrl}
              alt=""
              data-testid={`row-entity-image-${entity.id}`}
              sx={{width: 48, height: 48, objectFit: 'cover', borderRadius: 2}}
            />
          ) : (
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: 'action.hover',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
              }}>
              {entity.name.slice(0, 1).toUpperCase()}
            </Box>
          )}
          <Box sx={{minWidth: 0, flexGrow: 1}}>
            <Typography variant="h6" noWrap>
              {entity.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              {entity.contact.email || '-'}
            </Typography>
          </Box>
          <Chip size="small" label={entity.status} />
        </Stack>

        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Typography variant="body2">
            {i18n.t<string>('entity.score')}: {entity.score}
          </Typography>
          <Typography variant="body2">
            {i18n.t<string>('entity.active')}:{' '}
            {entity.active
              ? i18n.t<string>('common.yes')
              : i18n.t<string>('common.no')}
          </Typography>
          <Typography variant="body2">
            {i18n.t<string>('entity.dueDate')}: {entity.dueDate || '-'}
          </Typography>
        </Stack>

        <Stack direction="row" justifyContent="flex-end">
          <IconButton
            aria-label={i18n.t<string>('entity.edit.action')}
            data-testid={`button-edit-entity-id-${entity.id}`}
            onClick={() => onEdit(entity)}>
            <EditIcon />
          </IconButton>
          <IconButton
            aria-label={i18n.t<string>('entity.patch.action')}
            data-testid={`button-patch-entity-id-${entity.id}`}
            onClick={() => onPatch(entity)}>
            <TuneIcon />
          </IconButton>
          <IconButton
            aria-label={i18n.t<string>('entity.delete.title')}
            data-testid={`button-delete-entity-id-${entity.id}`}
            onClick={() => onDelete(entity)}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      </Stack>
    </CardContent>
  </Card>
);

export default EntityRow;
