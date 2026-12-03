export const CV_SUBDOMAIN = 'cv.nicholaskenji.com';
export const CV_PDF_URL = '/cv/Nicholas-CV.pdf';

/**
 * Returns true only when the site is accessed via the dedicated CV subdomain.
 * In production, strictly requires `cv.nicholaskenji.com`.
 * In local development, also allows `cv.localhost` or `?cv=1` on localhost/127.0.0.1.
 */
export function isCvSubdomain() {
  if (typeof window === 'undefined') return false;

  const host = window.location.hostname.toLowerCase();

  if (host === CV_SUBDOMAIN) {
    return true;
  }

  if (host === 'cv.localhost') {
    return true;
  }

  if (import.meta.env.DEV && (host === 'localhost' || host === '127.0.0.1')) {
    const params = new URLSearchParams(window.location.search);
    return params.get('cv') === '1';
  }

  return false;
}
