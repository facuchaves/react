import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import EntityFormFields from './EntityFormFields';
import {emptyEntityForm} from './entityForm';
import '../../i18n';

test('shows field errors and reports blur', () => {
  const onBlurField = vi.fn();
  render(
    <EntityFormFields
      entity={emptyEntityForm()}
      fieldErrors={{
        status: 'El estado no es válido',
        dueDate: 'La fecha no es válida',
        phone: 'phone must be a string',
        active: 'active must be a boolean value',
      }}
      onChange={() => {}}
      onBlurField={onBlurField}
      onFieldEdit={() => {}}
    />,
  );

  expect(screen.getByText('El estado no es válido')).toBeInTheDocument();
  expect(screen.getByTestId('due_date_test_id')).toHaveTextContent(
    'La fecha no es válida',
  );
  expect(screen.getByTestId('phone_test_id')).toHaveTextContent(
    'phone must be a string',
  );
  expect(screen.getByText('active must be a boolean value')).toBeInTheDocument();

  fireEvent.blur(
    document.querySelector('[data-testid="due_date_test_id"] input') as Element,
  );
  fireEvent.blur(
    document.querySelector('[data-testid="phone_test_id"] input') as Element,
  );
  fireEvent.blur(screen.getByRole('combobox'));
  fireEvent.blur(
    document.querySelector('[data-testid="description_test_id"] input') as Element,
  );
  fireEvent.blur(screen.getByTestId('active_test_id'));
  fireEvent.blur(
    document.querySelector('[data-testid="email_test_id"] input') as Element,
  );
  expect(onBlurField).toHaveBeenCalled();
});
