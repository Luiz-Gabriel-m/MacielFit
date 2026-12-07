const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart'];

const ID_PATTERNS = {
  ga4: /^G-[A-Z0-9]{6,16}$/i,
  gads: /^AW-[0-9]{6,14}$/i,
  meta: /^[0-9]{8,20}$/,
  clarity: /^[a-z0-9]{6,20}$/i,
};

function sanitizeId(value, pattern) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return pattern.test(trimmed) ? trimmed : '';
}

function injectScript(src) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement('script');
  script.src = src;
  script.async = true;
  script.referrerPolicy = 'strict-origin-when-cross-origin';
  document.head.appendChild(script);
}

function initGtag(measurementIds) {
  const ids = measurementIds.filter(Boolean);
  if (ids.length === 0) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  ids.forEach((id) => {
    window.gtag('config', id, { transport_type: 'beacon' });
  });

  injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`);
}

function initMetaPixel(pixelId) {
  if (!pixelId || window.fbq) return;

  const fbq = function fbqFn() {
    if (fbq.callMethod) {
      fbq.callMethod.apply(fbq, arguments);
    } else {
      fbq.queue.push(arguments);
    }
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  injectScript('https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

function initClarity(projectId) {
  if (!projectId || window.clarity) return;

  window.clarity = function clarityFn() {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  injectScript(`https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`);
}

export function scheduleDeferredPixels() {
  if (typeof window === 'undefined') return;

  const config = {
    ga4Id: sanitizeId(import.meta.env.VITE_GA4_ID, ID_PATTERNS.ga4),
    gadsId: sanitizeId(import.meta.env.VITE_GOOGLE_ADS_ID, ID_PATTERNS.gads),
    metaPixelId: sanitizeId(import.meta.env.VITE_META_PIXEL_ID, ID_PATTERNS.meta),
    clarityId: sanitizeId(import.meta.env.VITE_CLARITY_ID, ID_PATTERNS.clarity),
  };

  let initialized = false;

  const bootstrap = () => {
    if (initialized) return;
    initialized = true;

    INTERACTION_EVENTS.forEach((evt) => {
      window.removeEventListener(evt, bootstrap);
    });

    initGtag([config.ga4Id, config.gadsId]);
    initMetaPixel(config.metaPixelId);
    initClarity(config.clarityId);
  };

  INTERACTION_EVENTS.forEach((evt) => {
    window.addEventListener(evt, bootstrap, { once: true, passive: true });
  });
}
