/**
 * ErrorBoundary — React class component that catches JavaScript errors
 * anywhere in its child tree and displays a user-friendly fallback UI.
 *
 * React Error Boundaries MUST be class components — hooks cannot do this.
 */

import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
    this.handleRetry = this.handleRetry.bind(this);
  }

  static getDerivedStateFromError(error) {
    // Update state to show fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to console (in production, send to an error tracking service like Sentry)
    console.error("[ErrorBoundary] Caught an error:", error, errorInfo);
    this.setState({ errorInfo });

    // TODO: integrate error tracking
    // if (window.Sentry) Sentry.captureException(error, { extra: errorInfo });
  }

  handleRetry() {
    this.setState({ hasError: false, error: null, errorInfo: null });
  }

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      const FallbackComponent = this.props.fallback;
      if (FallbackComponent) {
        return <FallbackComponent error={this.state.error} onRetry={this.handleRetry} />;
      }

      return (
        <div className="error-boundary-container" role="alert" aria-live="assertive">
          <div className="error-boundary-card">
            <div className="error-boundary-icon" aria-hidden="true">⚠️</div>
            <h2 className="error-boundary-title">Something went wrong</h2>
            <p className="error-boundary-message">
              Something went wrong, please retry in some time or connect with admin.
            </p>
            {import.meta.env.DEV && this.state.error && (
              <details className="error-boundary-details">
                <summary>Developer details</summary>
                <pre>{this.state.error.toString()}</pre>
                {this.state.errorInfo && (
                  <pre>{this.state.errorInfo.componentStack}</pre>
                )}
              </details>
            )}
            <div className="error-boundary-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={this.handleRetry}
              >
                Try again
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => window.location.reload()}
              >
                Reload page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Inline error boundary for smaller UI sections
 * Shows a compact error state instead of full-page
 */
export class InlineErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("[InlineErrorBoundary]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="inline-error" role="alert">
          <span>⚠️</span>
          <span>Something went wrong, please retry in some time or connect with admin.</span>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="inline-error-retry"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
