import TurndownService from 'turndown';

const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
});

/**
 * Converts HTML string to Markdown using Turndown.
 */
export function convertToMarkdown(html: string): string {
  if (!html) return '';
  return turndownService.turndown(html);
}
