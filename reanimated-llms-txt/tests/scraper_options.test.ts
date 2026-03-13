import { expect, test, describe, vi } from 'vitest';
import { Scraper } from '../src/scraper';
import { PlaywrightCrawler } from 'crawlee';

vi.mock('crawlee', async () => {
  const actual = await vi.importActual('crawlee') as any;
  return {
    ...actual,
    PlaywrightCrawler: vi.fn().mockImplementation(function(options) {
      this.options = options;
      this.run = vi.fn().mockResolvedValue(undefined);
    }),
  };
});

describe('Scraper Options', () => {
  test('Scraper should not have maxRequestsPerCrawl limit by default', () => {
    new Scraper('https://example.com');
    const PlaywrightCrawlerMock = PlaywrightCrawler as any;
    const callOptions = PlaywrightCrawlerMock.mock.calls[0][0];
    expect(callOptions.maxRequestsPerCrawl).toBeUndefined();
  });

  test('Scraper should filter out non-v4 documentation paths', async () => {
    const scraper = new Scraper('https://docs.swmansion.com/react-native-reanimated/docs');
    const PlaywrightCrawlerMock = PlaywrightCrawler as any;
    const requestHandler = PlaywrightCrawlerMock.mock.calls[0][0].requestHandler;
    
    const enqueueLinks = vi.fn();
    await requestHandler({ 
      page: { content: vi.fn().mockResolvedValue('') }, 
      request: { url: 'https://docs.swmansion.com/react-native-reanimated/docs' },
      enqueueLinks 
    });
    
    expect(enqueueLinks).toHaveBeenCalledWith(expect.objectContaining({
      transformRequestFunction: expect.any(Function)
    }));
    
    const transformRequestFunction = enqueueLinks.mock.calls[0][0].transformRequestFunction;
    
    expect(transformRequestFunction({ url: 'https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started' })).toBeTruthy();
    expect(transformRequestFunction({ url: 'https://docs.swmansion.com/react-native-reanimated/docs/3.x/getting-started' })).toBeFalsy();
    expect(transformRequestFunction({ url: 'https://docs.swmansion.com/react-native-reanimated/docs/2.x/getting-started' })).toBeFalsy();
  });
});
