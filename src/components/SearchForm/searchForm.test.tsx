import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import SearchForm from './index';
import '../../i18n';

const openSelect = (label: string) => {
  fireEvent.mouseDown(screen.getByLabelText(label));
};

test('submits search, filters, and sort', () => {
  const onSearch = vi.fn();
  render(
    <SearchForm
      query={{page: 1, limit: 10, sort: 'name', order: 'ASC'}}
      onSearch={onSearch}
    />,
  );

  fireEvent.change(screen.getByTestId('search_entity_name_id'), {
    target: {value: 'abc'},
  });
  fireEvent.submit(screen.getByTestId('search_entity_from_test_id'));

  expect(onSearch).toHaveBeenCalledWith(
    expect.objectContaining({
      page: 1,
      q: 'abc',
      sort: 'name',
      order: 'ASC',
    }),
  );
});

test('submits status, active, sort, and order filters', () => {
  const onSearch = vi.fn();
  render(
    <SearchForm
      query={{page: 2, limit: 10, q: 'prev', status: 'DRAFT', active: true}}
      onSearch={onSearch}
    />,
  );

  openSelect('Estado');
  fireEvent.click(screen.getByRole('option', {name: 'ACTIVE'}));
  openSelect('Activo');
  fireEvent.click(screen.getByRole('option', {name: 'No'}));
  openSelect('Ordenar');
  fireEvent.click(screen.getByRole('option', {name: 'Puntaje'}));
  openSelect('Sentido');
  fireEvent.click(screen.getByRole('option', {name: 'DESC'}));
  fireEvent.submit(screen.getByTestId('search_entity_from_test_id'));

  expect(onSearch).toHaveBeenCalledWith({
    page: 1,
    q: 'prev',
    status: 'ACTIVE',
    active: false,
    sort: 'score',
    order: 'DESC',
  });
});

test('omits empty search filters', () => {
  const onSearch = vi.fn();
  render(<SearchForm query={{page: 1, limit: 10}} onSearch={onSearch} />);

  fireEvent.submit(screen.getByTestId('search_entity_from_test_id'));

  expect(onSearch).toHaveBeenCalledWith({
    page: 1,
    q: undefined,
    status: undefined,
    active: undefined,
    sort: 'name',
    order: 'ASC',
  });
});
