export type AppRoute = '/' | '/yoga-e-movimento' | '/massagens';

export const SITE_ORIGIN = 'https://aoy.netlify.app';

export interface RouteSEOConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  jsonLd: Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setDynamicJsonLd(schemas: Record<string, unknown>[]) {
  const existing = document.querySelectorAll('script[data-aoy-seo-ld="true"]');
  existing.forEach((node) => node.remove());

  const defaultStaticLd = document.querySelector(
    'script[type="application/ld+json"]:not([data-aoy-seo-ld="true"])',
  );
  if (defaultStaticLd) {
    defaultStaticLd.remove();
  }

  schemas.forEach((schema) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-aoy-seo-ld', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}

export function applyRouteSEO(config: RouteSEOConfig) {
  const canonicalUrl = `${SITE_ORIGIN}${config.canonicalPath}`;
  const imageUrl = config.ogImage ?? `${SITE_ORIGIN}/og-image.jpg`;

  document.title = config.title;
  setMetaTag('name', 'description', config.description);
  setCanonical(canonicalUrl);

  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:image', imageUrl);

  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);
  setMetaTag('name', 'twitter:image', imageUrl);

  setDynamicJsonLd(config.jsonLd);

  const gscToken = import.meta.env.VITE_GSC_VERIFICATION?.trim();
  if (gscToken) {
    setMetaTag('name', 'google-site-verification', gscToken);
  }
}

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/yoga-e-movimento') return '/yoga-e-movimento';
  if (clean === '/massagens') return '/massagens';
  return '/';
}
