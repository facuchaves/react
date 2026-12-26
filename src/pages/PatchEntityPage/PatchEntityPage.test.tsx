import React from 'react';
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

beforeEach(() => {
  vi.clearAllMocks();
});

const nameInput = () =>
  document.querySelector('[data-testid="name_test_id"] input') as HTMLInputElement;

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
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'No fields changed',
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
    'There are errors to solve',
  );
  expect(patchEntity).not.toHaveBeenCalled();
});

test('does not submit a patch form without email', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.change(
    document.querySelector('[data-testid="email_test_id"] input') as Element,
    {target: {value: ''}},
  );
  fireEvent.submit(screen.getByTestId('patch_entity_form_test_id'));

  expect(await screen.findByTestId('error_message_id_0')).toHaveTextContent(
    'There are errors to solve',
  );
  expect(patchEntity).not.toHaveBeenCalled();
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

test('cancels the patch and returns to the detail', async () => {
  vi.mocked(getEntity).mockResolvedValue(entity);
  render(<PatchEntityPage id="4" />);
  await waitForHydratedForm();

  fireEvent.click(screen.getByText('Cancel'));
  expect(patchEntity).not.toHaveBeenCalled();
});

test('shows a load error when the entity is missing', async () => {
  vi.mocked(getEntity).mockRejectedValue(new Error('missing'));
  render(<PatchEntityPage id="99" />);

  await waitFor(() =>
    expect(screen.getByTestId('ErrorIcon')).toBeInTheDocument(),
  );
});
