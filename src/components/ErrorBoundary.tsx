import React, {Component, ErrorInfo, ReactNode} from 'react';
import ServerErrorPage from '../pages/ServerErrorPage';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

class ErrorBoundary extends Component<Props, State> {
  state = {hasError: false};

  static getDerivedStateFromError() {
    return {hasError: true};
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    return undefined;
  }

  render() {
    if (this.state.hasError) {
      return <ServerErrorPage />;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
