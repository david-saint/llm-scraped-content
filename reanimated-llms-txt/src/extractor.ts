import * as cheerio from 'cheerio';

/**
 * Extracts the main content from the Reanimated documentation HTML and resolves relative links.
 */
export function extractContent(html: string, currentUrl: string): string {
  const $ = cheerio.load(html);
  
  // Resolve all relative links to absolute ones
  $('a').each((_, el) => {
    const href = $(el).attr('href');
    if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:')) {
      try {
        const absoluteUrl = new URL(href, currentUrl).href;
        $(el).attr('href', absoluteUrl);
      } catch (e) {
        // Ignore invalid URLs
      }
    }
  });

  // Strip Docusaurus anchor links (hash-link) from headers
  $('.hash-link, a[aria-hidden="true"]').remove();

  // Strip data URI images (often used for icons in admonitions)
  $('img[src^="data:"]').remove();

  // Format Admonitions/Callouts
  $('.admonition, [class*="alert"]').each((_, el) => {
    // Avoid double processing if nested
    if ($(el).parents('.admonition, [class*="alert"]').length > 0) return;

    const typeMatch = $(el).attr('class')?.match(/(?:admonition|alert)-(\w+)/);
    const type = typeMatch?.[1]?.toUpperCase() || 'NOTE';
    
    // Remove the heading as we'll add our own bold label
    $(el).find('.admonition-heading, [class*="heading"], .admonition-icon').remove();

    let content = $(el).find('.admonition-content').html();
    if (!content) {
      content = $(el).html();
    }
    
    $(el).replaceWith(`<blockquote><strong>${type}</strong><br/>${content}</blockquote>`);
  });

  // Exclude navigation and UI elements
  $('.pagination-nav, .theme-doc-footer, .theme-doc-breadcrumbs, .theme-doc-version-badge').remove();

  // Docusaurus typically uses .theme-doc-markdown for the main content
  const content = $('.theme-doc-markdown');
  
  if (content.length > 0) {
    return content.html() || '';
  }
  
  // Fallback to article
  const article = $('article');
  if (article.length > 0) {
    // Try to remove sidebars/nav if they somehow got into article
    return article.html() || '';
  }

  return '';
}
