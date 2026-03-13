import { expect, test, describe, vi } from 'vitest';
// We'll implement Scraper in src/scraper.ts
import { Scraper } from '../src/scraper';

describe('Scraper Basic Crawler', () => {
  test('Scraper should be initialized with a base URL', () => {
    const scraper = new Scraper('https://docs.swmansion.com/react-native-reanimated/docs');
    expect(scraper.baseUrl).toBe('https://docs.swmansion.com/react-native-reanimated/docs');
  });

  test('run() should be a function', async () => {
    const scraper = new Scraper('https://docs.swmansion.com/react-native-reanimated/docs');
    expect(typeof scraper.run).toBe('function');
  });
});
