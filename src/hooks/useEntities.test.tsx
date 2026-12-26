import React from 'react';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {act, renderHook, waitFor} from '@testing-library/react';
import reducer from '../features/entity/entitySlice';
import useEntities from './useEntities';
import {getEntities} from '../services/entityService';

vi.mock('../services/entityService');

const entity = {
  id: 2,
  name: 'B',
  score: 10,
  description: null,
  active: true,
  status: 'DRAFT' as const,
  dueDate: null,
  contact: {email: 'b@example.com', phone: null},
  imageUrl: null,
};

test('loads the entity list on mount', async () => {
  vi.mocked(getEntities).mockResolvedValue({
    items: [entity],
    total: 1,
    page: 1,
    limit: 10,
  });
  const store = configureStore({reducer: {entity: reducer}});
  const wrapper = ({children}: {children: React.ReactNode}) => (
    <Provider store={store}>{children}</Provider>
  );

  const {result} = renderHook(() => useEntities(), {wrapper});

  await waitFor(() => expect(result.current.entities).toEqual([entity]));

  act(() => {
    result.current.updateQuery({q: 'B', page: 1});
  });

  await waitFor(() =>
    expect(getEntities).toHaveBeenCalledWith(
      expect.objectContaining({q: 'B', page: 1}),
    ),
  );
});
