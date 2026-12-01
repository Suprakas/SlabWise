import { useCallback, useEffect, useState } from 'react';

// Turns a URL value back into the same type as its default.
function parseValue(raw, fallback) {
  if (typeof fallback === 'boolean') return raw === '1';
  if (typeof fallback === 'number') {
    const number = Number(raw);
    return Number.isFinite(number) && number >= 0 ? number : fallback;
  }
  return raw;
}

function serializeValue(value) {
  if (typeof value === 'boolean') return value ? '1' : '0';
  return String(value);
}

function readFromUrl(defaults) {
  const params = new URLSearchParams(window.location.search);
  const state = { ...defaults };
  for (const key of Object.keys(defaults)) {
    if (params.has(key)) state[key] = parseValue(params.get(key), defaults[key]);
  }
  return state;
}

/**
 * Like useState, but the state is also kept in the URL query string,
 * so a copied link (or a page refresh) restores the same inputs.
 * Only values that differ from the defaults are written, to keep URLs short.
 *
 * `defaults` must be a stable object (define it outside the component).
 */
export function useUrlState(defaults) {
  const [state, setState] = useState(() => readFromUrl(defaults));

  useEffect(() => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(state)) {
      if (value !== defaults[key]) params.set(key, serializeValue(value));
    }
    const query = params.toString();
    const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    // replaceState: update the URL without adding a history entry per keystroke.
    window.history.replaceState(null, '', url);
  }, [state, defaults]);

  const reset = useCallback(() => setState(defaults), [defaults]);

  return [state, setState, reset];
}
