import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import EntityPage from './index';
import {getEntity} from '../../services/entityService';
import '../../i18n';

vi.mock('../../services/entityService');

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

  await waitFor(() => expect(screen.getByText('Detalle')).toBeInTheDocument());
  expect(screen.getByText('#4')).toBeInTheDocument();
  expect(screen.getByTestId('entity_image_panel_id')).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('open_edit_entity_button_id'));
  fireEvent.click(screen.getByTestId('open_patch_entity_button_id'));
});

test('shows an error when the detail cannot be loaded', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  render(<EntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('ErrorIcon')).toBeInTheDocument(),
  );
});
