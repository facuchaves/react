import React from 'react';
// import Amplify from 'aws-amplify';
// import aws_exports from './aws-exports';
import Router from './router';
import Dashboard from './layouts/Dashboard';
import ErrorBoundary from './components/ErrorBoundary';
// Amplify.configure(aws_exports);

const App = () => (
  <Dashboard>
    <ErrorBoundary>
      <Router />
    </ErrorBoundary>
  </Dashboard>
);

export default App;
