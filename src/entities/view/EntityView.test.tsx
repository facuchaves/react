import React from 'react';
import {render, screen} from '@testing-library/react';
import EntityView from './index';
import '../../i18n';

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
        imageUrl: 'http://localhost:8080/uploads/entities/7/a.png',
      }}
    />,
  );

  expect(screen.getByTestId('entity_detail_image_id')).toBeInTheDocument();
  expect(screen.getByText('#7')).toBeInTheDocument();
  expect(screen.getByText('Vista')).toBeInTheDocument();
  expect(screen.getByText(/Detalle/)).toBeInTheDocument();
  expect(screen.getAllByText(/ACTIVE/).length).toBeGreaterThan(0);
  expect(screen.getByText(/vista@example.com/)).toBeInTheDocument();
});

test('shows dashes when optional fields are empty', () => {
  render(
    <EntityView
      entity={{
        id: 8,
        name: 'Vacia',
        score: 0,
        description: null,
        active: false,
        status: 'DRAFT',
        dueDate: null,
        contact: {email: 'vacia@example.com', phone: null},
        imageUrl: null,
      }}
    />,
  );

  expect(screen.getAllByText(/-/).length).toBeGreaterThan(0);
  expect(screen.getByText(/Activo:\s*no/)).toBeInTheDocument();
});
