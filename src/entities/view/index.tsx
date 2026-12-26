import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography, {TypographyProps} from '@mui/material/Typography';
import {styled} from '@mui/material/styles';
import i18n from 'i18next';
import {Entity as EntityModel} from '../../types/entity';

const StyledCard = styled(Card)(() => ({
  minWidth: 275,
}));

const PosTypography = styled(Typography)<TypographyProps>(() => ({
  marginBottom: 12,
}));

const Entity = ({entity}: {entity: EntityModel}) => (
  <StyledCard>
    <CardContent>
      <PosTypography variant="h5" component="h2">
        #{entity.id}
      </PosTypography>
      <PosTypography variant="h5" component="h2">
        {entity.name}
      </PosTypography>
      {entity.imageUrl ? (
        <img
          src={entity.imageUrl}
          alt={entity.name}
          data-testid="entity_detail_image_id"
          style={{maxWidth: 240, display: 'block', marginBottom: 12}}
        />
      ) : null}
      <PosTypography>
        {i18n.t<string>('entity.score')}: {entity.score}
      </PosTypography>
      <PosTypography>
        {i18n.t<string>('entity.description')}: {entity.description || '-'}
      </PosTypography>
      <PosTypography>
        {i18n.t<string>('entity.status')}: {entity.status}
      </PosTypography>
      <PosTypography>
        {i18n.t<string>('entity.active')}:{' '}
        {entity.active
          ? i18n.t<string>('common.yes')
          : i18n.t<string>('common.no')}
      </PosTypography>
      <PosTypography>
        {i18n.t<string>('entity.dueDate')}: {entity.dueDate || '-'}
      </PosTypography>
      <PosTypography>
        {i18n.t<string>('entity.contact.email')}: {entity.contact.email}
      </PosTypography>
      <PosTypography>
        {i18n.t<string>('entity.contact.phone')}: {entity.contact.phone || '-'}
      </PosTypography>
    </CardContent>
  </StyledCard>
);

export default Entity;
