/** Empty at the domain root; otherwise a leading slash with no trailing slash. */
export function normalizeBasePath(value = '') {
  const base = String(value).trim().replace(/\/+$/, '');
  if (!base) return '';
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+$/.test(base)) {
    throw new Error('Base path must contain only slash-separated letters, numbers, hyphens, or underscores.');
  }
  return base;
}

export function publicPath(path, basePath = '') {
  return normalizeBasePath(basePath) + '/' + path.replace(/^\/+/, '');
}
