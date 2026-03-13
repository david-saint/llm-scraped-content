import { expect, test, describe, vi } from 'vitest';
import { main } from '../src/index';
import * as fs from 'fs/promises';

vi.mock('fs/promises', () => ({
  writeFile: vi.fn(),
  mkdir: vi.fn()
}));

// Mock Scraper to avoid real network requests in unit tests
vi.mock('../src/scraper', () => {
  return {
    Scraper: vi.fn().mockImplementation(function() {
      return {
        run: vi.fn().mockResolvedValue(undefined),
        results: new Map([['url1', 'markdown1']])
      };
    })
  };
});

describe('Main Entry Point', () => {
  test('main function should orchestrate scraping and file generation', async () => {
    await main('https://example.com', './test-output');
    
    expect(fs.mkdir).toHaveBeenCalledWith('./test-output', { recursive: true });
    expect(fs.writeFile).toHaveBeenCalledWith('./test-output/llms.txt', expect.any(String));
    expect(fs.writeFile).toHaveBeenCalledWith('./test-output/llms-full.txt', expect.any(String));
  });
});
