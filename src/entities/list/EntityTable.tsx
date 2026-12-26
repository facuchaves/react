import React from 'react';
import Grid from '@mui/material/Grid2';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import i18n from 'i18next';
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

const EntitiesListWrapper = ({children}: {children: React.ReactNode}) => (
  <Grid size={{xs: 12}}>
    <Paper
      sx={{
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 400,
        width: '100%',
        overflowX: 'auto',
      }}>
      {children}
    </Paper>
  </Grid>
);

const skeletonArray = [...Array(10).keys()];

const EntitiesTable = ({
  entities,
  loading,
  onRowClick,
  onEdit,
  onPatch,
  onDelete,
}: Props) => (
  <EntitiesListWrapper>
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>{i18n.t<string>('entity.name')}</TableCell>
          <TableCell>{i18n.t<string>('entity.score')}</TableCell>
          <TableCell>{i18n.t<string>('entity.status')}</TableCell>
          <TableCell>{i18n.t<string>('entity.active')}</TableCell>
          <TableCell>{i18n.t<string>('entity.dueDate')}</TableCell>
          <TableCell>{i18n.t<string>('entity.contact.email')}</TableCell>
          <TableCell>{i18n.t<string>('entity.actions')}</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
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
      </TableBody>
    </Table>
  </EntitiesListWrapper>
);

export default EntitiesTable;
