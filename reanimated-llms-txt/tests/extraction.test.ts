import { expect, test, describe } from 'vitest';
import * as cheerio from 'cheerio';
// We'll implement extractContent in src/extractor.ts
import { extractContent } from '../src/extractor';

describe('Content Extraction', () => {
  test('extractContent should return the inner HTML of the main documentation container', () => {
    const html = `
      <html>
        <body>
          <div class="theme-doc-markdown">
            <h1>Main Title</h1>
            <p>Relevant <a href="./other-page">documentation</a> content.</p>
          </div>
        </body>
      </html>
    `;
    const result = extractContent(html, 'https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started');
    expect(result).toContain('<h1>Main Title</h1>');
    expect(result).toContain('href="https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/other-page"');
  });

  test('extractContent should strip Docusaurus anchor links from headers', () => {
    const html = `
      <div class="theme-doc-markdown">
        <h1>Main Title<a class="hash-link" href="#main-title" title="Direct link to Main Title">​</a></h1>
        <h2>Sub Title<a class="hash-link" href="#sub-title" title="Direct link to Sub Title">​</a></h2>
      </div>
    `;
    const result = extractContent(html, 'https://example.com');
    expect(result).toContain('<h1>Main Title</h1>');
    expect(result).toContain('<h2>Sub Title</h2>');
    expect(result).not.toContain('class="hash-link"');
  });

  test('extractContent should format Docusaurus Admonitions into readable blocks', () => {
    const html = `
      <div class="theme-doc-markdown">
        <div class="admonition admonition-note alert alert--secondary">
          <div class="admonition-heading"><h5>note</h5></div>
          <div class="admonition-content"><p>This is a note.</p></div>
        </div>
        <div class="admonition admonition-warning alert alert--warning">
          <div class="admonition-heading"><h5>warning</h5></div>
          <div class="admonition-content"><p>This is a warning.</p></div>
        </div>
      </div>
    `;
    const result = extractContent(html, 'https://example.com');
    expect(result).toContain('<blockquote>');
    expect(result).toContain('<strong>NOTE</strong>');
    expect(result).toContain('This is a note.');
    expect(result).toContain('<strong>WARNING</strong>');
    expect(result).toContain('This is a warning.');
  });

  test('extractContent should exclude navigation and UI elements like pagination and edit links', () => {
    const html = `
      <div class="theme-doc-markdown">
        <h1>Content</h1>
        <nav class="pagination-nav">Next Page</nav>
        <footer class="theme-doc-footer">
          <a class="theme-doc-footer-edit-link" href="#">Edit this page</a>
        </footer>
      </div>
    `;
    const result = extractContent(html, 'https://example.com');
    expect(result).toContain('<h1>Content</h1>');
    expect(result).not.toContain('pagination-nav');
    expect(result).not.toContain('Edit this page');
  });

  test('extractContent should return empty string if container is not found', () => {
    const html = '<html><body><div>No content here</div></body></html>';
    const result = extractContent(html, 'https://docs.swmansion.com');
    expect(result).toBe('');
  });
});
