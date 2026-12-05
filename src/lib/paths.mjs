// Keep all public URLs portable between project Pages, a personal domain and Vercel.
export function deployment(pagesUrl) {
  const url = new URL(pagesUrl);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new TypeError('Expected an absolute http(s) Pages URL with no credentials or query');
  }
  return { site: url.origin, base: url.pathname.replace(/\/*$/, '/') };
}

export function publicPath(path, base = '/') {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) throw new TypeError('Expected a local site path');
  return `${base.replace(/\/*$/, '/')}${path.replace(/^\/+/, '')}`;
}
