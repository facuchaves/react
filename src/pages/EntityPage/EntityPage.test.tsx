import React from 'react';
import axios from 'axios';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import EntityPage from './index';
import {getEntity} from '../../services/entityService';
import '../../i18n';

vi.mock('../../services/entityService');

const axiosStatusError = (status: number) => {
  const error = new axios.AxiosError('fail');
  error.response = {
    data: {},
    status,
    statusText: 'Error',
    headers: {},
    config: {} as any,
  };
  return error;
};

test('renders the entity detail', async () => {
  vi.mocked(getEntity).mockResolvedValue({
    id: 4,
    name: 'Detalle',
    score: 12,
    description: 'Texto',
    active: true,
    status: 'ACTIVE',
    dueDate: '2026-12-31',
    contact: {email: 'detalle@example.com', phone: null},
    imageUrl: null,
  });

  render(<EntityPage id="4" />);

  expect(screen.getByTestId('entity_loading_id')).toBeInTheDocument();
  await waitFor(() => expect(screen.getByText('Detalle')).toBeInTheDocument());
  expect(screen.getByText('#4')).toBeInTheDocument();
  expect(screen.getByTestId('entity_image_panel_id')).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('open_edit_entity_button_id'));
  fireEvent.click(screen.getByTestId('open_patch_entity_button_id'));
  fireEvent.click(screen.getByTestId('back_to_list_from_detail_id'));
  expect(window.location.pathname).toBe('/entities');
});

test('shows the not found page when the entity is missing', async () => {
  vi.mocked(getEntity).mockRejectedValue(axiosStatusError(404));
  render(<EntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('not_found_page_id')).toBeInTheDocument(),
  );
});

test('shows the server error page when the detail cannot be loaded', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  render(<EntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('server_error_page_id')).toBeInTheDocument(),
  );
});
