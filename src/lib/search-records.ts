// Adapted from astro-academia v2.0.0 (MIT; see LICENSE-astro-academia.txt).
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { toString } from 'mdast-util-to-string';
import type { RootContent } from 'mdast';

const parser = unified().use(remarkParse);

function plainText(node: RootContent): string {
  if (node.type === 'html') return '';
  if ('children' in node && node.type !== 'paragraph' && node.type !== 'heading') {
    return node.children.map(plainText).join(' ');
  }
  return toString(node, { includeHtml: false });
}

export function blogSearchContent(body: string) {
  return parser.parse(body).children.map(plainText).join(' ').replace(/\s+/g, ' ').trim();
}

export function sitePath(base: string, path: string) {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

/**
 * Where a project search result should go: its own web link (PDF or page) when
 * it is a safe http(s) or site-relative link, otherwise its card on /papers.
 */
export function projectSearchUrl(link: string | undefined, base: string, anchor: string) {
  const fallback = sitePath(base, `papers#${anchor}`);
  const value = (link ?? '').trim();
  if (!value || value === '#') return fallback;
  // Only publish web links; placeholder or unsafe schemes point to the project card.
  try {
    const resolved = new URL(value, 'https://search.invalid');
    if (!['http:', 'https:'].includes(resolved.protocol)) return fallback;
    if (/^(https?:)?\/\//i.test(value)) return value;
    if (value.startsWith('#')) return sitePath(base, `papers${value}`);
    return sitePath(base, value);
  } catch {
    return fallback;
  }
}
