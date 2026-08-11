// Lightweight client-side error reporter for the React error boundary.
// Swap the body of reportAppError for your analytics/monitoring provider
// (Sentry, LogRocket, etc.) if you want production error tracking.

export function reportAppError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const message =
    error instanceof Response
      ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
      : error instanceof Error
        ? error.message
        : String(error);

  console.error("[app error]", message, {
    route: window.location.pathname,
    ...context,
  });
}
