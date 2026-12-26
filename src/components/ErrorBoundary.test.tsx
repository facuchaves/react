import React from 'react';
import {render, screen} from '@testing-library/react';
import ErrorBoundary from './ErrorBoundary';
import '../i18n';

const Broken = () => {
  throw new Error('boom');
};

test('renders children when there is no error', () => {
  render(
    <ErrorBoundary>
      <div>ok</div>
    </ErrorBoundary>,
  );

  expect(screen.getByText('ok')).toBeInTheDocument();
});

test('shows the server error page when a child throws', () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

  render(
    <ErrorBoundary>
      <Broken />
    </ErrorBoundary>,
  );

  expect(screen.getByTestId('server_error_page_id')).toBeInTheDocument();
  spy.mockRestore();
});
