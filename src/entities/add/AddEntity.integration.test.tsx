import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import {act} from 'react-dom/test-utils';
import AddEntityForm from './AddEntityForm';
import {createEntity} from '../../services/entityService';

vi.mock('../../services/entityService');

vi.mock('../../hooks/reactReduxHooks', () => ({
  useEntityDispatch: () => () => {},
}));

const mockedCreateEntity = vi.mocked(createEntity);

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

test('Should close', () => {
  const handleClose = vi.fn();

  act(() => {
    render(<AddEntityForm onSuccess={() => {}} onClose={handleClose} />);
  });

  const closeButton = screen.getByTestId(
    'close_modal_add_entity_button_id',
  ) as Element;

  act(() => {
    fireEvent.click(closeButton);
  });
  expect(handleClose).toHaveBeenCalledTimes(1);
});

test('Should call success', async () => {
  const handleSuccess = vi.fn();
  mockedCreateEntity.mockResolvedValue({
    id: 10,
    name: 'some name',
    score: 0,
    active: true,
    status: 'DRAFT',
    contact: {email: 'some@example.com', phone: null},
  } as any);

  act(() => {
    render(<AddEntityForm onSuccess={handleSuccess} onClose={() => {}} />);
  });

  await act(async () => {
    fillRequiredFields();
    const saveButton = screen.getByTestId('save_entity_button_id') as Element;
    saveButton.dispatchEvent(new MouseEvent('click', {bubbles: true}));
    await tick();
  });

  expect(handleSuccess).toHaveBeenCalledTimes(1);
  expect(mockedCreateEntity).toHaveBeenCalledWith(
    expect.objectContaining({
      name: 'some name',
      contact: expect.objectContaining({email: 'some@example.com'}),
    }),
  );
  expect(mockedCreateEntity.mock.calls[0][0]).not.toHaveProperty('id');
});
