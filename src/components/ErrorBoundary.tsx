import { Component, ErrorInfo, ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center">
          <p className="text-2xl mb-4">🌙</p>
          <p className="text-lg">占いの星が乱れています…</p>
          <p className="text-sm mt-2 text-dark-brown/70">ページを再読み込みしてください。</p>
        </div>
      );
    }
    return this.props.children;
  }
}
