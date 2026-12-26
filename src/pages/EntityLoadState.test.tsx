import React from 'react';
import {render, screen} from '@testing-library/react';
import EntityLoadState from './EntityLoadState';
import '../i18n';

test('shows the loading state', () => {
  render(
    <EntityLoadState loading error={false} notFound={false} ready={false}>
      <div>contenido</div>
    </EntityLoadState>,
  );

  expect(screen.getByTestId('entity_loading_id')).toHaveTextContent(
    'Cargando entidad...',
  );
});

test('shows the not found page', () => {
  render(
    <EntityLoadState loading={false} error notFound ready={false}>
      <div>contenido</div>
    </EntityLoadState>,
  );

  expect(screen.getByTestId('not_found_page_id')).toBeInTheDocument();
});

test('shows the server error page', () => {
  render(
    <EntityLoadState loading={false} error notFound={false} ready={false}>
      <div>contenido</div>
    </EntityLoadState>,
  );

  expect(screen.getByTestId('server_error_page_id')).toBeInTheDocument();
});

test('renders children when the entity is ready', () => {
  render(
    <EntityLoadState loading={false} error={false} notFound={false} ready>
      <div>contenido</div>
    </EntityLoadState>,
  );

  expect(screen.getByText('contenido')).toBeInTheDocument();
});
