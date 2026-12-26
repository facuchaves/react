import React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';

type Props = {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
};

const EntitiesPagination = ({page, limit, total, onPageChange}: Props) => {
  const lastPage = Math.max(1, Math.ceil(total / limit) || 1);

  return (
    <Stack
      direction="row"
      spacing={2}
      alignItems="center"
      sx={{mt: 2}}
      data-testid="entities_pagination_id">
      <Button
        disabled={page <= 1}
        data-testid="entities_prev_page_id"
        onClick={() => onPageChange(page - 1)}>
        {i18n.t<string>('entity.list.prev')}
      </Button>
      <Typography data-testid="entities_page_label_id">
        {i18n.t('entity.list.page', {page, lastPage, total})}
      </Typography>
      <Button
        disabled={page >= lastPage}
        data-testid="entities_next_page_id"
        onClick={() => onPageChange(page + 1)}>
        {i18n.t<string>('entity.list.next')}
      </Button>
    </Stack>
  );
};

export default EntitiesPagination;
