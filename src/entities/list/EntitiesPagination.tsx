import React, {useEffect, useState} from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';

type Props = {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
};

const parsePageInput = (value: string, lastPage: number) => {
  const next = Number.parseInt(value, 10);
  if (!Number.isInteger(next)) {
    return null;
  }
  return Math.min(lastPage, Math.max(1, next));
};

const EntitiesPagination = ({page, limit, total, onPageChange}: Props) => {
  const lastPage = Math.max(1, Math.ceil(total / limit) || 1);
  const [pageInput, setPageInput] = useState(String(page));

  useEffect(() => {
    setPageInput(String(page));
  }, [page]);

  const goToTypedPage = () => {
    const nextPage = parsePageInput(pageInput, lastPage);
    if (nextPage === null) {
      setPageInput(String(page));
      return;
    }

    setPageInput(String(nextPage));
    if (nextPage !== page) {
      onPageChange(nextPage);
    }
  };

  return (
    <Stack
      spacing={1}
      alignItems="center"
      sx={{mt: 3}}
      data-testid="entities_pagination_id">
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        justifyContent="center">
        <Button
          variant="outlined"
          disabled={page <= 1}
          data-testid="entities_prev_page_id"
          onClick={() => onPageChange(page - 1)}>
          {i18n.t<string>('entity.list.prev')}
        </Button>
        <TextField
          value={pageInput}
          onChange={(event) => setPageInput(event.target.value)}
          onBlur={goToTypedPage}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              goToTypedPage();
            }
          }}
          size="small"
          inputProps={{
            'data-testid': 'entities_page_input_id',
            inputMode: 'numeric',
            'aria-label': i18n.t<string>('entity.list.pageLabel'),
            style: {textAlign: 'center'},
          }}
          sx={{width: 72}}
        />
        <Button
          variant="outlined"
          disabled={page >= lastPage}
          data-testid="entities_next_page_id"
          onClick={() => onPageChange(page + 1)}>
          {i18n.t<string>('entity.list.next')}
        </Button>
      </Stack>
      <Typography
        variant="body2"
        color="text.secondary"
        data-testid="entities_page_label_id">
        {i18n.t('entity.list.page', {page, lastPage, total})}
      </Typography>
    </Stack>
  );
};

export default EntitiesPagination;
