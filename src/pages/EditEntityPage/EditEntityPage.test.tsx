import React from 'react';
import axios from 'axios';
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
  fireEvent.blur(nameInput());
  expect(screen.getByTestId('save_edit_entity_button_id')).toBeDisabled();
  fireEvent.submit(screen.getByTestId('edit_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'Hay errores para resolver',
  );
  expect(screen.getByTestId('name_test_id')).toHaveTextContent(
    'Este campo es obligatorio',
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
    'Hay errores para resolver',
  );
  expect(replaceEntity).not.toHaveBeenCalled();
});

test('shows an email error on edit only after leaving the input', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(emailInput(), {target: {value: 'bad-email'}});
  expect(screen.getByTestId('email_test_id')).not.toHaveTextContent(
    'El email no es válido',
  );
  expect(screen.getByTestId('save_edit_entity_button_id')).toBeDisabled();

  fireEvent.blur(emailInput());
  expect(screen.getByTestId('email_test_id')).toHaveTextContent(
    'El email no es válido',
  );

  fireEvent.change(emailInput(), {target: {value: 'detalle@example.com'}});
  expect(screen.getByTestId('email_test_id')).not.toHaveTextContent(
    'El email no es válido',
  );

  fireEvent.change(emailInput(), {target: {value: ''}});
  expect(screen.getByTestId('email_test_id')).toHaveTextContent(
    'Este campo es obligatorio',
  );
});

test('cancels the edit and returns to the detail', async () => {
  window.history.pushState({}, '', '/entity/4/edit');
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.click(screen.getByTestId('cancel_edit_entity_button_id'));
  expect(replaceEntity).not.toHaveBeenCalled();
  expect(window.location.pathname).toBe('/entity/4');
});

test('cancels the edit and returns to the list', async () => {
  window.history.pushState({}, '', '/entity/4/edit?from=list');
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.click(screen.getByTestId('cancel_edit_entity_button_id'));
  expect(replaceEntity).not.toHaveBeenCalled();
  expect(window.location.pathname).toBe('/entities');
});

test('asks before leaving an edited form', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(nameInput(), {target: {value: 'Cambio'}});
  fireEvent.click(screen.getByTestId('cancel_edit_entity_button_id'));
  expect(screen.getByTestId('unsaved_changes_dialog_id')).toBeInTheDocument();

  fireEvent.click(screen.getByTestId('unsaved_stay_button_id'));
  await waitFor(() =>
    expect(
      screen.queryByTestId('unsaved_changes_dialog_id'),
    ).not.toBeInTheDocument(),
  );

  fireEvent.click(screen.getByTestId('cancel_edit_entity_button_id'));
  fireEvent.click(screen.getByTestId('unsaved_leave_button_id'));
  expect(replaceEntity).not.toHaveBeenCalled();
});

test('shows the not found page when the entity is missing', async () => {
  vi.mocked(getEntity).mockRejectedValue(axiosStatusError(404));
  render(<EditEntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('not_found_page_id')).toBeInTheDocument(),
  );
});

test('shows a load error when the entity cannot be loaded', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  render(<EditEntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('server_error_page_id')).toBeInTheDocument(),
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

test('shows PUT validation errors on the field', async () => {
  const error = new axios.AxiosError('fail');
  error.response = {
    data: {message: ['score must not be greater than 100']},
    status: 422,
    statusText: 'Unprocessable Entity',
    headers: {},
    config: {} as any,
  };
  vi.mocked(getEntity).mockResolvedValue(entity);
  vi.mocked(replaceEntity).mockRejectedValue(error);

  render(<EditEntityPage id="4" />);
  await waitForHydratedForm();
  fireEvent.submit(screen.getByTestId('edit_entity_form_test_id'));

  expect(await screen.findByTestId('score_test_id')).toHaveTextContent(
    'score must not be greater than 100',
  );
  expect(screen.queryByTestId('error_message_id_0')).not.toBeInTheDocument();
});
