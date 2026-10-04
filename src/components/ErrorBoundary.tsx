"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
  /** A short name for this boundary, shown in the fallback and logged to the console on crash. */
  label: string;
  /** When this changes (e.g. switching student or tab), a crashed boundary resets automatically. */
  resetKey?: string | number;
}

interface State {
  error: Error | null;
}

/**
 * Localized crash containment for one Parent Dashboard tab panel. Without this, an uncaught
 * render error in e.g. AnalyticsDashboard would unmount the whole page — including the tab bar
 * itself — which looks exactly like "clicking a tab does nothing" (see parent-dashboard/page.tsx).
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[ErrorBoundary: ${this.props.label}]`, error, info.componentStack);
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
          <p className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="h-4 w-4" /> Something went wrong loading {this.props.label}.
          </p>
          <p className="text-rose-700">{this.state.error.message || "An unexpected error occurred."}</p>
          <button
            type="button"
            onClick={() => this.setState({ error: null })}
            className="flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
