import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import SearchForm from './index';
import '../../i18n';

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
