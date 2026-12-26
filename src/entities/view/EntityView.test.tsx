import React from 'react';
import {render, screen} from '@testing-library/react';
import EntityView from './index';

test('shows the full entity model', () => {
  render(
    <EntityView
      entity={{
        id: 7,
        name: 'Vista',
        score: 44,
        description: 'Detalle',
        active: true,
        status: 'ACTIVE',
        dueDate: '2026-12-31',
        contact: {email: 'vista@example.com', phone: '123'},
        imageUrl: null,
      }}
    />,
  );

  expect(screen.getByText('#7')).toBeInTheDocument();
  expect(screen.getByText('Vista')).toBeInTheDocument();
  expect(screen.getByText(/Detalle/)).toBeInTheDocument();
  expect(screen.getByText(/ACTIVE/)).toBeInTheDocument();
  expect(screen.getByText(/vista@example.com/)).toBeInTheDocument();
});
