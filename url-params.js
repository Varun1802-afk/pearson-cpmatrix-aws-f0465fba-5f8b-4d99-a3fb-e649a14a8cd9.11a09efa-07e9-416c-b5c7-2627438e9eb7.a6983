(() => {
  'use strict';

  function generateUuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  function applyQueryParameters() {
    if (!window.history || typeof window.history.replaceState !== 'function') {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    if (params.has('referenceId')) {
      return;
    }

    const locale = navigator.language || 'en-US';
    const timestamp = new Date().toISOString();

    const defaults = {
      referenceId: generateUuid(),
      requestId: generateUuid(),
      locale,
      timestamp,
      pageId: generateUuid(),
      trackingReference: generateUuid(),
      version: '1.0',
      navigationId: generateUuid(),
      contextId: generateUuid()
    };

    Object.entries(defaults).forEach(([key, value]) => {
      if (!params.has(key)) {
        params.set(key, value);
      }
    });

    const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
  }

  applyQueryParameters();
})();
