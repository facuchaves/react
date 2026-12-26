import React from 'react';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {render, screen, waitFor} from '@testing-library/react';
import EntitiesPage from './index';
import reducer from '../../features/entity/entitySlice';
import {getEntities} from '../../services/entityService';
import '../../i18n';

vi.mock('../../services/entityService');

test('renders search and list', async () => {
  vi.mocked(getEntities).mockResolvedValue({
    items: [],
    total: 0,
    page: 1,
    limit: 10,
  });
  const store = configureStore({reducer: {entity: reducer}});

  render(
    <Provider store={store}>
      <EntitiesPage />
    </Provider>,
  );

  expect(screen.getByTestId('search_entity_from_test_id')).toBeInTheDocument();
  await waitFor(() => expect(getEntities).toHaveBeenCalled());
});
