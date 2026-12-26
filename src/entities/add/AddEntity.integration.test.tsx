import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import {act} from 'react-dom/test-utils';
import AddEntityForm from './AddEntityForm';
import '../../i18n';

const unwrap = vi.fn();
const dispatch = vi.fn(() => ({unwrap}));

vi.mock('../../hooks/reactReduxHooks', () => ({
  useEntityDispatch: () => dispatch,
}));

const tick = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 0);
  });

const fillRequiredFields = () => {
  const nameField = document.querySelector(
    '[data-testid="name_test_id"] input',
  ) as Element;
  const emailField = document.querySelector(
    '[data-testid="email_test_id"] input',
  ) as Element;

  fireEvent.change(nameField, {target: {value: 'some name'}});
  fireEvent.change(emailField, {target: {value: 'some@example.com'}});
};

beforeEach(() => {
  unwrap.mockReset();
  dispatch.mockClear();
});

test('Should close', () => {
  const handleClose = vi.fn();

  act(() => {
    render(<AddEntityForm onSuccess={() => {}} onClose={handleClose} />);
  });

  act(() => {
    fireEvent.click(screen.getByTestId('close_modal_add_entity_button_id'));
  });
  expect(handleClose).toHaveBeenCalledTimes(1);
});

test('asks before closing a dirty add form', () => {
  const handleClose = vi.fn();
  render(<AddEntityForm onSuccess={() => {}} onClose={handleClose} />);

  fireEvent.change(
    document.querySelector('[data-testid="name_test_id"] input') as Element,
    {target: {value: 'borrador'}},
  );
  fireEvent.click(screen.getByTestId('close_modal_add_entity_button_id'));
  expect(screen.getByTestId('unsaved_changes_dialog_id')).toBeInTheDocument();
  expect(handleClose).not.toHaveBeenCalled();

  fireEvent.click(screen.getByTestId('unsaved_leave_button_id'));
  expect(handleClose).toHaveBeenCalledTimes(1);
});

test('Should call success', async () => {
  const handleSuccess = vi.fn();
  unwrap.mockResolvedValue([]);

  act(() => {
    render(<AddEntityForm onSuccess={handleSuccess} onClose={() => {}} />);
  });

  await act(async () => {
    fillRequiredFields();
    fireEvent.submit(screen.getByTestId('add_entity_from_test_id'));
    await tick();
  });

  expect(handleSuccess).toHaveBeenCalledTimes(1);
});

test('Should update the full model fields', async () => {
  render(<AddEntityForm onSuccess={() => {}} onClose={() => {}} />);

  fireEvent.change(
    document.querySelector('[data-testid="score_test_id"] input') as Element,
    {target: {value: '12'}},
  );
  fireEvent.change(
    document.querySelector(
      '[data-testid="description_test_id"] input',
    ) as Element,
    {target: {value: 'texto'}},
  );
  fireEvent.change(
    document.querySelector('[data-testid="due_date_test_id"] input') as Element,
    {target: {value: '2026-12-31'}},
  );
  fireEvent.change(
    document.querySelector('[data-testid="phone_test_id"] input') as Element,
    {target: {value: '123'}},
  );
  fireEvent.click(screen.getByTestId('active_test_id'));
  fireEvent.mouseDown(screen.getByRole('combobox'));
  fireEvent.click(await screen.findByRole('option', {name: 'ACTIVE'}));

  expect(
    (document.querySelector('[data-testid="score_test_id"] input') as HTMLInputElement)
      .value,
  ).toBe('12');
});

test('Should show validation errors', async () => {
  render(<AddEntityForm onSuccess={() => {}} onClose={() => {}} />);

  fireEvent.submit(screen.getByTestId('add_entity_from_test_id'));

  expect(
    await screen.findByTestId('error_message_id_0'),
  ).toHaveTextContent('Hay errores para resolver');
  expect(screen.getByTestId('name_test_id')).toHaveTextContent(
    'Este campo es obligatorio',
  );
  expect(screen.getByTestId('email_test_id')).toHaveTextContent(
    'Este campo es obligatorio',
  );
});

test('Should show a name error when only email is filled', async () => {
  render(<AddEntityForm onSuccess={() => {}} onClose={() => {}} />);

  fireEvent.change(
    document.querySelector('[data-testid="email_test_id"] input') as Element,
    {target: {value: 'only-email@example.com'}},
  );
  fireEvent.submit(screen.getByTestId('add_entity_from_test_id'));

  expect(
    await screen.findByTestId('error_message_id_0'),
  ).toHaveTextContent('Hay errores para resolver');
  expect(screen.getByTestId('name_test_id')).toHaveTextContent(
    'Este campo es obligatorio',
  );
});

test('Should show a non-array API error', async () => {
  unwrap.mockRejectedValue(new Error('network down'));

  act(() => {
    render(<AddEntityForm onSuccess={() => {}} onClose={() => {}} />);
  });

  await act(async () => {
    fillRequiredFields();
    fireEvent.submit(screen.getByTestId('add_entity_from_test_id'));
    await tick();
  });

  expect(screen.getByTestId('error_message_id_0').textContent).toBe(
    'network down',
  );
});

test('Should show API error', async () => {
  unwrap.mockRejectedValue(['name must be a string']);

  act(() => {
    render(<AddEntityForm onSuccess={() => {}} onClose={() => {}} />);
  });

  await act(async () => {
    fillRequiredFields();
    fireEvent.submit(screen.getByTestId('add_entity_from_test_id'));
    await tick();
  });

  expect(screen.getByTestId('error_message_id_0').textContent).toBe(
    'name must be a string',
  );
});
