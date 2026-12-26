import React from 'react';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import EntitiesList from './index';
import reducer from '../../features/entity/entitySlice';
import {deleteEntity, getEntities} from '../../services/entityService';
import '../../i18n';

vi.mock('../../services/entityService');

const entity = {
  id: 2,
  name: 'Desde API',
  score: 10,
  description: null,
  active: true,
  status: 'DRAFT' as const,
  dueDate: null,
  contact: {email: 'b@example.com', phone: null},
  imageUrl: 'http://localhost:8080/uploads/entities/2/a.png',
};

const listResponse = {
  items: [entity],
  total: 1,
  page: 1,
  limit: 10,
};

const renderList = () => {
  const store = configureStore({reducer: {entity: reducer}});
  return render(
    <Provider store={store}>
      <EntitiesList />
    </Provider>,
  );
};

test('renders entities from the API', async () => {
  vi.mocked(getEntities).mockResolvedValue(listResponse);
  renderList();

  await waitFor(() =>
    expect(screen.getByText('Desde API')).toBeInTheDocument(),
  );
  expect(screen.getByTestId('row-entity-image-2')).toBeInTheDocument();
});

test('shows an error when the list cannot be loaded', async () => {
  vi.mocked(getEntities).mockRejectedValue(new Error('down'));
  renderList();

  await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
});

test('shows an empty state', async () => {
  vi.mocked(getEntities).mockResolvedValue({
    items: [],
    total: 0,
    page: 1,
    limit: 10,
  });
  renderList();

  expect(await screen.findByTestId('entities_empty_id')).toHaveTextContent(
    'No se encontraron entidades',
  );
});

test('searches and paginates against the API', async () => {
  vi.mocked(getEntities).mockResolvedValue({
    items: [entity],
    total: 25,
    page: 1,
    limit: 10,
  });
  renderList();

  await waitFor(() =>
    expect(screen.getByText('Desde API')).toBeInTheDocument(),
  );

  fireEvent.change(screen.getByTestId('search_entity_name_id'), {
    target: {value: 'Desde'},
  });
  fireEvent.submit(screen.getByTestId('search_entity_from_test_id'));

  await waitFor(() =>
    expect(getEntities).toHaveBeenCalledWith(
      expect.objectContaining({q: 'Desde', page: 1}),
    ),
  );

  fireEvent.click(screen.getByTestId('entities_next_page_id'));
  await waitFor(() =>
    expect(getEntities).toHaveBeenCalledWith(expect.objectContaining({page: 2})),
  );
});

test('opens the add modal and deletes an entity', async () => {
  vi.mocked(getEntities).mockResolvedValue(listResponse);
  vi.mocked(deleteEntity).mockResolvedValue();
  renderList();

  await waitFor(() =>
    expect(screen.getByText('Desde API')).toBeInTheDocument(),
  );

  fireEvent.click(screen.getByTestId('open_add_entity_modal_button_id'));
  expect(screen.getByTestId('modal_add_entity_test_id')).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('close_modal_add_entity_button_id'));

  fireEvent.click(screen.getByTestId('row-entity-name-2'));
  fireEvent.click(screen.getByTestId('button-edit-entity-id-2'));
  fireEvent.click(screen.getByTestId('button-patch-entity-id-2'));
  fireEvent.click(screen.getByTestId('button-delete-entity-id-2'));
  fireEvent.click(screen.getByTestId('close_delete_entity_dialog_button'));
  expect(deleteEntity).not.toHaveBeenCalled();

  fireEvent.click(screen.getByTestId('button-delete-entity-id-2'));
  fireEvent.click(screen.getByTestId('agree_delete_entity_dialog_button'));

  await waitFor(() => expect(deleteEntity).toHaveBeenCalledWith(2));
});
