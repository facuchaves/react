import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import NotFoundPage from './index';
import '../../i18n';

test('shows the not found page and goes back to the list', () => {
  render(<NotFoundPage />);

  expect(screen.getByTestId('not_found_page_id')).toHaveTextContent(
    'Página no encontrada',
  );
  fireEvent.click(screen.getByTestId('back_to_list_button_id'));
});
