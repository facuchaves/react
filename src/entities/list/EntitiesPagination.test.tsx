import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import EntitiesPagination from './EntitiesPagination';
import '../../i18n';

test('moves between pages', () => {
  const onPageChange = vi.fn();
  render(
    <EntitiesPagination
      page={2}
      limit={10}
      total={25}
      onPageChange={onPageChange}
    />,
  );

  fireEvent.click(screen.getByTestId('entities_prev_page_id'));
  fireEvent.click(screen.getByTestId('entities_next_page_id'));

  expect(onPageChange).toHaveBeenCalledWith(1);
  expect(onPageChange).toHaveBeenCalledWith(3);
});
