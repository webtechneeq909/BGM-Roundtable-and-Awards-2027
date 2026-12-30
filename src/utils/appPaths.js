// Works cleanly on both local dev ("/") and MilesWeb subfolder ("/nominations/")
const rawBase = import.meta.env.BASE_URL || '/';
export const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');
export const API_BASE = `${BASE_PATH}/api`;

export function assetUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
