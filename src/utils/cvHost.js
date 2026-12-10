export const CV_SUBDOMAIN = 'cv.nicholaskenji.com';

export const CV_VERSIONS = {
  ats: {
    id: 'ats',
    label: 'ATS',
    title: {
      en: 'ATS-Friendly (No Photo)',
      id: 'Versi ATS (Tanpa Foto)',
    },
  },
  creative: {
    id: 'creative',
    label: 'Creative',
    title: {
      en: 'Creative Edition (With Photo)',
      id: 'Versi Creative (Dengan Foto)',
    },
  },
};

export const CV_LANGUAGES = {
  en: {
    id: 'en',
    label: 'EN',
    fullName: 'English',
  },
  id: {
    id: 'id',
    label: 'ID',
    fullName: 'Indonesia',
  },
};

export function getCvPdfAsset(version = 'ats', lang = 'en') {
  const safeVersion = version === 'creative' ? 'creative' : 'ats';
  const safeLang = lang === 'id' ? 'id' : 'en';
  const versionTag = safeVersion === 'creative' ? 'Creative' : 'ATS';
  const langTag = safeLang.toUpperCase();

  return {
    url: `/cv/Nicholas-CV-${versionTag}-${langTag}.pdf`,
    downloadName: `Nicholas-Kenji-CV-${versionTag}-${langTag}.pdf`,
  };
}

export const CV_PDF_URL = getCvPdfAsset('ats', 'en').url;

/**
 * Reads optional `?type=ats` or `?type=creative` from the URL query string.
 * Defaults to `'ats'`.
 */
export function getInitialCvVersion() {
  if (typeof window === 'undefined') return 'ats';
  const params = new URLSearchParams(window.location.search);
  const type = (params.get('type') || '').toLowerCase();
  if (type === 'creative' || type === 'ats') {
    return type;
  }
  return 'ats';
}

/**
 * Reads optional `?lang=en` or `?lang=id` from the URL query string.
 * Defaults to `'en'` (English).
 */
export function getInitialCvLanguage() {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const lang = (params.get('lang') || '').toLowerCase();
  if (lang === 'id' || lang === 'en') {
    return lang;
  }
  return 'en';
}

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
