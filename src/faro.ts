import {initializeFaro, getWebInstrumentations} from '@grafana/faro-react';
import {TracingInstrumentation} from '@grafana/faro-web-tracing';

initializeFaro({
  url: import.meta.env.VITE_FARO_COLLECTOR_URL || 'https://faro-collector-prod-us-west-0.grafana.net/collect/d8ee716edb26e844e0c072017d2e636d',
  app: {
    name: import.meta.env.VITE_FARO_APP_NAME || 'nak vegas',
    version: '0.0.0',
    environment: import.meta.env.VITE_FARO_ENVIRONMENT || import.meta.env.MODE,
  },
  instrumentations: [...getWebInstrumentations(), new TracingInstrumentation()],
  ignoreErrors: [
    // Benign browser layout warnings
    /^ResizeObserver loop limit exceeded$/,
    /^ResizeObserver loop completed with undelivered notifications$/,
    // Opaque cross-origin script errors with no actionable detail
    /^Script error\.$/,
    // Errors originating from browser extensions
    /chrome-extension:\/\//,
    /moz-extension:\/\//,
  ],
  experimental: {
    trackNavigation: true,
  },
});
