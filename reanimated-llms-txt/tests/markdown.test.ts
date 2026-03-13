import { expect, test, describe } from 'vitest';
// We'll implement convertToMarkdown in src/converter.ts
import { convertToMarkdown } from '../src/converter';

describe('Markdown Conversion', () => {
  test('convertToMarkdown should convert simple HTML to Markdown', () => {
    const html = '<h1>Title</h1><p>Description with <strong>bold</strong> text.</p>';
    const result = convertToMarkdown(html);
    expect(result).toBe('# Title\n\nDescription with **bold** text.');
  });

  test('convertToMarkdown should handle links correctly', () => {
    const html = '<a href="https://example.com">Link</a>';
    const result = convertToMarkdown(html);
    expect(result).toBe('[Link](https://example.com)');
  });

  test('convertToMarkdown should preserve code blocks', () => {
    const html = '<pre><code>const x = 10;</code></pre>';
    const result = convertToMarkdown(html);
    // Turndown default for pre/code
    expect(result).toContain('```');
    expect(result).toContain('const x = 10;');
  });
});
