import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import EditEntityPage from './index';
import {getEntity, replaceEntity} from '../../services/entityService';
import '../../i18n';

vi.mock('../../services/entityService');

beforeEach(() => {
  vi.clearAllMocks();
});

const entity = {
  id: 4,
  name: 'Detalle',
  score: 12,
  description: 'Texto',
  active: true,
  status: 'ACTIVE' as const,
  dueDate: '2026-12-31',
  contact: {email: 'detalle@example.com', phone: null},
  imageUrl: null,
};

const nameInput = () =>
  document.querySelector('[data-testid="name_test_id"] input') as HTMLInputElement;

const emailInput = () =>
  document.querySelector(
    '[data-testid="email_test_id"] input',
  ) as HTMLInputElement;

const waitForHydratedForm = async () => {
  await waitFor(() => expect(nameInput().value).toBe('Detalle'));
};

test('loads the entity and replaces it with PUT', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  vi.mocked(replaceEntity).mockResolvedValue({...entity, name: 'Nuevo'});

  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(nameInput(), {target: {value: 'Nuevo'}});
  fireEvent.submit(screen.getByTestId('edit_entity_form_test_id'));

  await waitFor(() =>
    expect(replaceEntity).toHaveBeenCalledWith(
      4,
      expect.objectContaining({name: 'Nuevo'}),
    ),
  );
  expect(vi.mocked(replaceEntity).mock.calls[0][1]).not.toHaveProperty('id');
});

test('does not submit an invalid edit form', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(nameInput(), {target: {value: ''}});
  fireEvent.submit(screen.getByTestId('edit_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'There are errors to solve',
  );
  expect(replaceEntity).not.toHaveBeenCalled();
});

test('does not submit an edit form without email', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(emailInput(), {target: {value: ''}});
  fireEvent.submit(screen.getByTestId('edit_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'There are errors to solve',
  );
  expect(replaceEntity).not.toHaveBeenCalled();
});

test('cancels the edit and returns to the detail', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.click(screen.getByText('Cancel'));
  expect(replaceEntity).not.toHaveBeenCalled();
});

test('shows a load error when the entity is missing', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  render(<EditEntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('ErrorIcon')).toBeInTheDocument(),
  );
});

test('shows API errors from PUT', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  vi.mocked(replaceEntity).mockRejectedValue(new Error('Entity with id 4 not found'));

  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();
  fireEvent.submit(screen.getByTestId('edit_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'Entity with id 4 not found',
  );
});
