import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import {Entity as EntityModel} from '../../types/entity';

const facts = (entity: EntityModel) => [
  {label: i18n.t<string>('entity.score'), value: String(entity.score)},
  {
    label: i18n.t<string>('entity.description'),
    value: entity.description || '-',
  },
  {label: i18n.t<string>('entity.status'), value: entity.status},
  {
    label: i18n.t<string>('entity.active'),
    value: entity.active
      ? i18n.t<string>('common.yes')
      : i18n.t<string>('common.no'),
  },
  {label: i18n.t<string>('entity.dueDate'), value: entity.dueDate || '-'},
  {label: i18n.t<string>('entity.contact.email'), value: entity.contact.email},
  {
    label: i18n.t<string>('entity.contact.phone'),
    value: entity.contact.phone || '-',
  },
];

const Entity = ({entity}: {entity: EntityModel}) => (
  <Card variant="outlined">
    <CardContent>
      <Stack spacing={2}>
        <Stack direction="row" spacing={2} alignItems="center">
          {entity.imageUrl ? (
            <Box
              component="img"
              src={entity.imageUrl}
              alt={entity.name}
              data-testid="entity_detail_image_id"
              sx={{
                width: {xs: 72, md: 96},
                height: {xs: 72, md: 96},
                objectFit: 'cover',
                borderRadius: 3,
              }}
            />
          ) : (
            <Box
              sx={{
                width: {xs: 72, md: 96},
                height: {xs: 72, md: 96},
                borderRadius: 3,
                bgcolor: 'action.hover',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
                fontSize: 28,
              }}>
              {entity.name.slice(0, 1).toUpperCase()}
            </Box>
          )}
          <Box>
            <Typography color="text.secondary">#{entity.id}</Typography>
            <Typography variant="h4" component="h2" sx={{wordBreak: 'break-word'}}>
              {entity.name}
            </Typography>
            <Chip size="small" label={entity.status} sx={{mt: 1}} />
          </Box>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr'},
            gap: 1.5,
          }}>
          {facts(entity).map((fact) => (
            <Box
              key={fact.label}
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'action.hover',
              }}>
              <Typography>
                {fact.label}: {fact.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

export default Entity;
