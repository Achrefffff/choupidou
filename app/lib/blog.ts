export const CHOUPIDOU_BLOG_HANDLE = 'choupinews';

export type BlogCategoryKey = 'all' | 'familles' | 'evenements' | 'choupiblog';

const BYLINE_REGEX =
  /^\s*Par\s+([^,\n]+?)(?:,?\s+pour\s+(?:Choupidou|ChoupiPlume)|,\s*(?:Choupidou|ChoupiPlume))\b\.?/i;

const LEADING_BYLINE_HTML_REGEX =
  /^\s*<(?:p|div|span|em|strong|h[1-6])[^>]*>(?:\s*<(?:em|i|strong|b|span)[^>]*>)*\s*Par\s+[^<]{2,80}?(?:Choupidou|ChoupiPlume)[^<]*?(?:<\/(?:em|i|strong|b|span)>\s*)*<\/(?:p|div|span|em|strong|h[1-6])>\s*/i;

export function formatFrenchDate(isoDate?: string | null): string {
  if (!isoDate) return '';
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

function stripRawCodeFromText(text: string): string {
  return text
    .replace(/\{\s*"@context"[\s\S]*?\}\s*(?=[A-ZÀ-Ÿ]|$)/g, ' ')
    .replace(/\.[a-z0-9_-]+[^{]*\{[^}]*\}/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractArticleAuthor(
  content?: string | null,
  contentHtml?: string | null,
): string {
  const plainFromHtml = contentHtml
    ? contentHtml
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, '\n')
        .replace(/&nbsp;/g, ' ')
        .replace(/&#39;|&rsquo;/g, "'")
        .replace(/&amp;/g, '&')
        .trim()
    : '';

  const candidate = plainFromHtml || stripRawCodeFromText(content || '');
  const firstLines = candidate.slice(0, 260);
  const match = firstLines.match(BYLINE_REGEX);
  if (match?.[1]) {
    const cleaned = match[1].replace(/\s+/g, ' ').trim();
    if (cleaned.length >= 2 && cleaned.length <= 60) {
      return cleaned;
    }
  }

  return 'Équipe Choupidou';
}

export function cleanArticleHtml(contentHtml?: string | null): string {
  if (!contentHtml) return '';
  return contentHtml
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(LEADING_BYLINE_HTML_REGEX, '');
}

export function estimateReadingMinutes(text?: string | null): number {
  if (!text) return 2;
  const cleaned = stripRawCodeFromText(text);
  const words = cleaned.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

export function buildCleanExcerpt(
  excerpt?: string | null,
  content?: string | null,
  maxLength = 155,
): string {
  const raw = excerpt?.trim() || content?.trim() || '';
  const source = stripRawCodeFromText(raw)
    .replace(BYLINE_REGEX, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (source.length <= maxLength) return source;
  return `${source.slice(0, maxLength).replace(/\s+\S*$/, '')}…`;
}

export function classifyArticle(article: {
  title: string;
  tags?: string[] | null;
}): {
  category: Exclude<BlogCategoryKey, 'all'>;
  label: string;
  accent: string;
  dot: string;
} {
  const haystack = `${article.title} ${(article.tags ?? []).join(' ')}`.toLowerCase();

  if (
    /bike and run|course|événement|evenement|bougie|marathon|coulisses|défi|defi|sport/.test(
      haystack,
    )
  ) {
    return {
      category: 'evenements',
      label: 'Événements',
      accent: 'text-choupidou-pink',
      dot: 'bg-choupidou-pink',
    };
  }

  if (
    /hospitalisation|hôpital|hopital|famille|frère|frere|sœur|soeur|doula|école|ecole|lien|don|enfant|berceau/.test(
      haystack,
    )
  ) {
    return {
      category: 'familles',
      label: 'Familles & hôpital',
      accent: 'text-choupidou-blue',
      dot: 'bg-choupidou-blue',
    };
  }

  return {
    category: 'choupiblog',
    label: 'Choupiblog',
    accent: 'text-choupidou-coral',
    dot: 'bg-choupidou-coral',
  };
}
