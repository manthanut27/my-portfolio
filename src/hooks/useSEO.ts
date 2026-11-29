import { useEffect } from 'react';

export const DEFAULT_TITLE = 'Manthan Utekar | Full-Stack Engineer & Software Developer';
export const DEFAULT_DESCRIPTION =
  'Portfolio of Manthan Utekar — Full-Stack Engineer based in Mumbai. Specializing in high-performance web applications, scalable system architectures, React, TypeScript, Node.js, and Supabase.';

interface UseSEOOptions {
  title?: string;
  description?: string;
  enableTabNotice?: boolean;
  noIndex?: boolean;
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
}: UseSEOOptions = {}) => {
  useEffect(() => {
    // 1. Update Document Title
    document.title = title;

    // 2. Update Primary Meta Description & Robots Directives
    upsertMetaTag(['meta[name="description"]'], description, {
      attr: 'name',
      value: 'description',
    });
    upsertMetaTag(
      ['meta[name="robots"]'],
      noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
      { attr: 'name', value: 'robots' }
    );

    // 3. Update Open Graph Title & Description
    upsertMetaTag(['meta[property="og:title"]'], title);
    upsertMetaTag(['meta[property="og:description"]'], description);

    // 4. Update Twitter Title & Description (fallback to legacy property= if missing)
    upsertMetaTag(['meta[name="twitter:title"]', 'meta[property="twitter:title"]'], title);
    upsertMetaTag(
      ['meta[name="twitter:description"]', 'meta[property="twitter:description"]'],
      description
    );

    // 5. Tab Visibility Handler (keeps document.title clean)
    if (!enableTabNotice) return;

    const handleVisibilityChange = () => {
      document.title = title;
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [title, description, enableTabNotice, noIndex]);
};

export default useSEO;
