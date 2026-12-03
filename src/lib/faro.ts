export type TelemetryAttributes = Record<string, string | number | boolean>;

export interface FaroLikeApi {
  api?: {
    pushEvent?: (name: string, attributes?: Record<string, string>) => void;
    pushError?: (error: Error, options?: {context?: Record<string, string>}) => void;
    pushMeasurement?: (measurement: {type: string; values: Record<string, number>}) => void;
    setView?: (view: {name: string}) => void;
  };
}

declare global {
  interface Window {
    faro?: FaroLikeApi;
    __NAKVegasTelemetryQueue?: Array<{
      type: 'event' | 'error' | 'measurement' | 'view';
      name: string;
      timestamp: string;
      payload: Record<string, unknown>;
    }>;
  }
}

const MAX_BUFFER_SIZE = 100;
let initialized = false;

function stringifyAttributes(attrs?: TelemetryAttributes): Record<string, string> {
  if (!attrs) return {};
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(attrs)) {
    result[key] = String(value);
  }
  return result;
}

function enqueue(
  type: 'event' | 'error' | 'measurement' | 'view',
  name: string,
  payload: Record<string, unknown>,
) {
  if (typeof window === 'undefined') return;
  const queue = (window.__NAKVegasTelemetryQueue = window.__NAKVegasTelemetryQueue || []);
  queue.push({
    type,
    name,
    timestamp: new Date().toISOString(),
    payload,
  });
  if (queue.length > MAX_BUFFER_SIZE) {
    queue.shift();
  }
}

/**
 * Initializes lightweight RUM instrumentation hooks compatible with Grafana Faro.
 * When @grafana/faro-web-sdk is mounted on window.faro or configured via
 * VITE_FARO_COLLECTOR_URL, events, errors, and Web Vitals forward seamlessly.
 */
export function initFaroTelemetry(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  window.addEventListener('error', (event) => {
    const err = event.error instanceof Error ? event.error : new Error(event.message || 'Runtime error');
    trackError(err, {source: event.filename || 'window'});
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason instanceof Error ? event.reason : new Error(String(event.reason));
    trackError(reason, {source: 'unhandledrejection'});
  });

  if (typeof PerformanceObserver !== 'undefined') {
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          trackMeasurement('web_vitals', {lcp_ms: Math.round(last.startTime)});
        }
      });
      lcpObserver.observe({type: 'largest-contentful-paint', buffered: true});
    } catch {
      // Browser does not support buffered LCP observer
    }
  }
}

export function trackPageView(viewName: string): void {
  enqueue('view', viewName, {viewName});
  window.faro?.api?.setView?.({name: viewName});
  window.faro?.api?.pushEvent?.('page_view', {page: viewName});
}

export function trackEvent(eventName: string, attributes?: TelemetryAttributes): void {
  const stringified = stringifyAttributes(attributes);
  enqueue('event', eventName, stringified);
  window.faro?.api?.pushEvent?.(eventName, stringified);
}

export function trackError(error: Error, context?: TelemetryAttributes): void {
  const stringified = stringifyAttributes(context);
  enqueue('error', error.message, {stack: error.stack, ...stringified});
  window.faro?.api?.pushError?.(error, {context: stringified});
}

export function trackMeasurement(type: string, values: Record<string, number>): void {
  enqueue('measurement', type, values);
  window.faro?.api?.pushMeasurement?.({type, values});
}
