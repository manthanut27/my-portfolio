import { useEffect } from 'react';

export const CANONICAL_URL = 'https://www.manthanut.site/';
export const DEFAULT_TITLE = 'Manthan Utekar (manthanut) | Full-Stack Software Engineer';
export const DEFAULT_DESCRIPTION =
  'Official portfolio of Manthan Utekar (manthanut) — Full-Stack Engineer in Mumbai building React, TypeScript, Node.js, Supabase, and WebGL web apps.';

interface UseSEOOptions {
  title?: string;
  description?: string;
  enableTabNotice?: boolean;
  noIndex?: boolean;
  canonicalUrl?: string;
}

const upsertMetaTag = (
  selectors: string[],
  content: string,
  createAttr?: { attr: 'name' | 'property'; value: string }
) => {
  let meta: Element | null = null;
  for (const selector of selectors) {
    meta = document.querySelector(selector);
    if (meta) break;
  }

  if (!meta && createAttr) {
    meta = document.createElement('meta');
    meta.setAttribute(createAttr.attr, createAttr.value);
    document.head.appendChild(meta);
  }

  if (meta) {
    meta.setAttribute('content', content);
  }
};

export const useSEO = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  enableTabNotice = false,
  noIndex = false,
  canonicalUrl = CANONICAL_URL,
}: UseSEOOptions = {}) => {
  useEffect(() => {
    // 1. Update Document Title & meta[name="title"]
    document.title = title;
    upsertMetaTag(['meta[name="title"]'], title, {
      attr: 'name',
      value: 'title',
    });

    // 2. Update Primary Meta Description & Robots Directives
    upsertMetaTag(['meta[name="description"]'], description, {
      attr: 'name',
      value: 'description',
    });
    upsertMetaTag(
      ['meta[name="robots"]'],
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      { attr: 'name', value: 'robots' }
    );

    // 3. Manage Canonical Link (avoid pointing noindex/404 pages to homepage)
    let canonical = document.querySelector('link[rel="canonical"]');
    if (noIndex) {
      if (canonical) {
        canonical.remove();
      }
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }

    // 4. Update Open Graph Title & Description
    upsertMetaTag(['meta[property="og:title"]'], title, {
      attr: 'property',
      value: 'og:title',
    });
    upsertMetaTag(['meta[property="og:description"]'], description, {
      attr: 'property',
      value: 'og:description',
    });

    // 5. Update Twitter Title & Description (fallback to legacy property= if missing)
    upsertMetaTag(['meta[name="twitter:title"]', 'meta[property="twitter:title"]'], title, {
      attr: 'name',
      value: 'twitter:title',
    });
    upsertMetaTag(
      ['meta[name="twitter:description"]', 'meta[property="twitter:description"]'],
      description,
      {
        attr: 'name',
        value: 'twitter:description',
      }
    );

    // 6. Tab Visibility Handler (keeps document.title clean)
    if (!enableTabNotice) return;

    const handleVisibilityChange = () => {
      document.title = title;
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [title, description, enableTabNotice, noIndex, canonicalUrl]);
};

export default useSEO;
