import React from 'react';
import axios from 'axios';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import PatchEntityPage from './index';
import {getEntity, patchEntity} from '../../services/entityService';
import '../../i18n';

vi.mock('../../services/entityService');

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

beforeEach(() => {
  vi.clearAllMocks();
});

const nameInput = () =>
  document.querySelector('[data-testid="name_test_id"] input') as HTMLInputElement;

const emailInput = () =>
  document.querySelector(
    '[data-testid="email_test_id"] input',
  ) as HTMLInputElement;

const scoreInput = () =>
  document.querySelector(
    '[data-testid="score_test_id"] input',
  ) as HTMLInputElement;

const waitForHydratedForm = async () => {
  await waitFor(() => expect(nameInput().value).toBe('Detalle'));
};

test('patches only the changed score', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  vi.mocked(patchEntity).mockResolvedValue({...entity, score: 20});

  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(scoreInput(), {target: {value: '20'}});
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  await waitFor(() => expect(patchEntity).toHaveBeenCalledWith(4, {score: 20}));
  expect(vi.mocked(patchEntity).mock.calls[0][1]).not.toHaveProperty('id');
});

test('does not send an empty patch', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();
  expect(screen.getByTestId('save_patch_entity_button_id')).toBeDisabled();
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'No hay campos modificados',
  );
  expect(patchEntity).not.toHaveBeenCalled();
});

test('does not submit an invalid patch form', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(nameInput(), {target: {value: ''}});
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'Hay errores para resolver',
  );
  expect(patchEntity).not.toHaveBeenCalled();
});

test('does not submit a patch form without email', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(emailInput(), {target: {value: ''}});
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'Hay errores para resolver',
  );
  expect(patchEntity).not.toHaveBeenCalled();
});

test('shows an email error on patch only after leaving the input', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(emailInput(), {target: {value: 'bad-email'}});
  expect(screen.getByTestId('email_test_id')).not.toHaveTextContent(
    'El email no es válido',
  );
  expect(screen.getByTestId('save_patch_entity_button_id')).toBeDisabled();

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

test('shows API errors from PATCH', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  vi.mocked(patchEntity).mockRejectedValue(new Error('Entity with id 4 not found'));

  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();
  fireEvent.change(scoreInput(), {target: {value: '21'}});
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'Entity with id 4 not found',
  );
});

test('shows PATCH validation errors on the field', async () => {
  const error = new axios.AxiosError('fail');
  error.response = {
    data: {message: ['contact.email email must be an email']},
    status: 422,
    statusText: 'Unprocessable Entity',
    headers: {},
    config: {} as any,
  };
  vi.mocked(getEntity).mockResolvedValue(entity);
  vi.mocked(patchEntity).mockRejectedValue(error);

  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();
  fireEvent.change(scoreInput(), {target: {value: '21'}});
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  expect(await screen.findByTestId('email_test_id')).toHaveTextContent(
    'contact.email email must be an email',
  );
  expect(screen.queryByTestId('error_message_id_0')).not.toBeInTheDocument();
});

test('cancels the patch and returns to the detail', async () => {
  window.history.pushState({}, '', '/entity/4/patch');
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.click(screen.getByTestId('cancel_patch_entity_button_id'));
  expect(patchEntity).not.toHaveBeenCalled();
  expect(window.location.pathname).toBe('/entity/4');
});

test('cancels the patch and returns to the list', async () => {
  window.history.pushState({}, '', '/entity/4/patch?from=list');
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.click(screen.getByTestId('cancel_patch_entity_button_id'));
  expect(patchEntity).not.toHaveBeenCalled();
  expect(window.location.pathname).toBe('/entities');
});

test('asks before leaving a patched form', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(scoreInput(), {target: {value: '30'}});
  fireEvent.click(screen.getByTestId('cancel_patch_entity_button_id'));
  expect(screen.getByTestId('unsaved_changes_dialog_id')).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('unsaved_leave_button_id'));
  expect(patchEntity).not.toHaveBeenCalled();
});

test('shows the not found page when the entity is missing', async () => {
  vi.mocked(getEntity).mockRejectedValue(axiosStatusError(404));
  render(<PatchEntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('not_found_page_id')).toBeInTheDocument(),
  );
});

test('shows a load error when the entity cannot be loaded', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  render(<PatchEntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('server_error_page_id')).toBeInTheDocument(),
  );
});
