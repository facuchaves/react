import React, {useState} from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import MenuItem from '@mui/material/MenuItem';
import styled from 'styled-components';
import i18n from 'i18next';
import {
  ENTITY_STATUSES,
  EntitySortField,
  EntitySortOrder,
  EntityStatusValue,
  ListEntitiesQuery,
} from '../../types/entity';

const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
`;

type Props = {
  query: ListEntitiesQuery;
  onSearch: (query: ListEntitiesQuery) => void;
};

const SearchForm = ({query, onSearch}: Props) => {
  const [q, setQ] = useState(query.q ?? '');
  const [status, setStatus] = useState(query.status ?? '');
  const [active, setActive] = useState(
    query.active === undefined ? '' : String(query.active),
  );
  const [sort, setSort] = useState<EntitySortField>(query.sort ?? 'name');
  const [order, setOrder] = useState<EntitySortOrder>(query.order ?? 'ASC');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch({
      page: 1,
      q: q || undefined,
      status: (status || undefined) as EntityStatusValue | undefined,
      active: active === '' ? undefined : active === 'true',
      sort,
      order,
    });
  };

  return (
    <Paper variant="outlined" sx={{p: {xs: 1.5, sm: 2}, mb: 2.5}}>
      <Form
        onSubmit={handleSubmit}
        data-testid="search_entity_from_test_id">
      <TextField
        variant="outlined"
        name="q"
        label={i18n.t<string>('entity.list.search')}
        value={q}
        onChange={(event) => setQ(event.target.value)}
        inputProps={{'data-testid': 'search_entity_name_id'}}
        sx={{minWidth: {xs: '100%', sm: 220}, flex: {xs: '1 1 100%', sm: '0 0 auto'}}}
      />
      <TextField
        select
        label={i18n.t<string>('entity.status')}
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        inputProps={{'data-testid': 'search_entity_status_id'}}
        sx={{minWidth: {xs: '100%', sm: 140}}}>
        <MenuItem value="">{i18n.t<string>('entity.list.any')}</MenuItem>
        {ENTITY_STATUSES.map((value) => (
          <MenuItem key={value} value={value}>
            {value}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label={i18n.t<string>('entity.active')}
        value={active}
        onChange={(event) => setActive(event.target.value)}
        inputProps={{'data-testid': 'search_entity_active_id'}}
        sx={{minWidth: {xs: '100%', sm: 140}}}>
        <MenuItem value="">{i18n.t<string>('entity.list.any')}</MenuItem>
        <MenuItem value="true">{i18n.t<string>('entity.list.yes')}</MenuItem>
        <MenuItem value="false">{i18n.t<string>('entity.list.no')}</MenuItem>
      </TextField>
      <TextField
        select
        label={i18n.t<string>('entity.list.sort')}
        value={sort}
        onChange={(event) => setSort(event.target.value as EntitySortField)}
        inputProps={{'data-testid': 'search_entity_sort_id'}}
        sx={{minWidth: {xs: '100%', sm: 140}}}>
        <MenuItem value="name">{i18n.t<string>('entity.name')}</MenuItem>
        <MenuItem value="score">{i18n.t<string>('entity.score')}</MenuItem>
        <MenuItem value="dueDate">{i18n.t<string>('entity.dueDate')}</MenuItem>
      </TextField>
      <TextField
        select
        label={i18n.t<string>('entity.list.order')}
        value={order}
        onChange={(event) => setOrder(event.target.value as EntitySortOrder)}
        inputProps={{'data-testid': 'search_entity_order_id'}}
        sx={{minWidth: {xs: '100%', sm: 120}}}>
        <MenuItem value="ASC">ASC</MenuItem>
        <MenuItem value="DESC">DESC</MenuItem>
      </TextField>
      <Button variant="outlined" type="submit" data-testid="search_entity_submit_id">
        <SearchIcon />
        <Typography sx={{ml: 1}}>{i18n.t<string>('entity.list.search')}</Typography>
      </Button>
    </Form>
    </Paper>
  );
};

export default SearchForm;
