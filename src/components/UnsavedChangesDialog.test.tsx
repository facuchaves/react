import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import UnsavedChangesDialog from './UnsavedChangesDialog';
import '../i18n';

test('stays or leaves from the unsaved changes dialog', () => {
  const onStay = vi.fn();
  const onLeave = vi.fn();

  render(<UnsavedChangesDialog open onStay={onStay} onLeave={onLeave} />);

  expect(screen.getByTestId('unsaved_changes_dialog_id')).toHaveTextContent(
    'Cambios sin guardar',
  );
  fireEvent.click(screen.getByTestId('unsaved_stay_button_id'));
  fireEvent.click(screen.getByTestId('unsaved_leave_button_id'));

  expect(onStay).toHaveBeenCalledTimes(1);
  expect(onLeave).toHaveBeenCalledTimes(1);
});
