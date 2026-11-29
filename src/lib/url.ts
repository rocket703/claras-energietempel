/**
 * Hängt den Basis-Pfad an interne Links (z. B. „/claras-energietempel“ auf GitHub Pages).
 * Auf der eigenen Domain ist die Basis „/“ und Links bleiben unverändert.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const u = (path: string) => `${base}${path}`;

/** Entfernt den Basis-Pfad wieder (für den Vergleich mit Navigations-Links). */
export const stripBase = (path: string) => (base && path.startsWith(base) ? path.slice(base.length) || '/' : path);
