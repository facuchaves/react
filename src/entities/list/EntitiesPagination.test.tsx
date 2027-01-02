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

test('jumps to a typed page', () => {
  const onPageChange = vi.fn();
  render(
    <EntitiesPagination
      page={1}
      limit={10}
      total={25}
      onPageChange={onPageChange}
    />,
  );

  const input = screen.getByTestId('entities_page_input_id');
  fireEvent.change(input, {target: {value: '3'}});
  fireEvent.keyDown(input, {key: 'Enter'});

  expect(onPageChange).toHaveBeenCalledWith(3);
});

test('clamps an out of range page and restores invalid input', () => {
  const onPageChange = vi.fn();
  render(
    <EntitiesPagination
      page={2}
      limit={10}
      total={25}
      onPageChange={onPageChange}
    />,
  );

  const input = screen.getByTestId('entities_page_input_id');
  fireEvent.change(input, {target: {value: '9'}});
  fireEvent.blur(input);
  expect(onPageChange).toHaveBeenCalledWith(3);

  fireEvent.change(input, {target: {value: 'abc'}});
  fireEvent.blur(input);
  expect(input).toHaveValue('2');
});

test('ignores keys other than enter and keeps the current page', () => {
  const onPageChange = vi.fn();
  render(
    <EntitiesPagination
      page={2}
      limit={10}
      total={25}
      onPageChange={onPageChange}
    />,
  );

  const input = screen.getByTestId('entities_page_input_id');
  fireEvent.change(input, {target: {value: '2'}});
  fireEvent.keyDown(input, {key: 'Tab'});
  fireEvent.keyDown(input, {key: 'Enter'});

  expect(onPageChange).not.toHaveBeenCalled();
});
