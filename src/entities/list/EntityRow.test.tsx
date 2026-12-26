import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import EntityRow from './EntityRow';
import {Entity} from '../../types/entity';
import '../../i18n';

const entity: Entity = {
  id: 8,
  name: 'Sin imagen',
  score: 3,
  description: null,
  active: false,
  status: 'ARCHIVED',
  dueDate: null,
  contact: {email: 'row@example.com', phone: null},
  imageUrl: null,
};

test('renders fallbacks and action handlers', () => {
  const onClick = vi.fn();
  const onEdit = vi.fn();
  const onPatch = vi.fn();
  const onDelete = vi.fn();

  render(
    <table>
      <tbody>
        <EntityRow
          entity={entity}
          onClick={onClick}
          onEdit={onEdit}
          onPatch={onPatch}
          onDelete={onDelete}
        />
      </tbody>
    </table>,
  );

  expect(screen.queryByTestId('row-entity-image-8')).not.toBeInTheDocument();
  expect(screen.getByText('no')).toBeInTheDocument();
  expect(screen.getByText('-')).toBeInTheDocument();

  fireEvent.click(screen.getByTestId('row-entity-name-8'));
  fireEvent.click(screen.getByTestId('button-edit-entity-id-8'));
  fireEvent.click(screen.getByTestId('button-patch-entity-id-8'));
  fireEvent.click(screen.getByTestId('button-delete-entity-id-8'));

  expect(onClick).toHaveBeenCalledWith(entity);
  expect(onEdit).toHaveBeenCalledWith(entity);
  expect(onPatch).toHaveBeenCalledWith(entity);
  expect(onDelete).toHaveBeenCalledWith(entity);
});
