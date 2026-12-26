import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import ServerErrorPage from './index';
import '../../i18n';

test('shows the server error page and retries', () => {
  const reload = vi.fn();
  Object.defineProperty(window, 'location', {
    configurable: true,
    value: {...window.location, reload},
  });

  render(<ServerErrorPage />);

  expect(screen.getByTestId('server_error_page_id')).toHaveTextContent(
    'Algo salió mal',
  );
  fireEvent.click(screen.getByTestId('retry_server_error_button_id'));
  expect(reload).toHaveBeenCalled();
  fireEvent.click(screen.getByTestId('back_to_list_button_id'));
});
