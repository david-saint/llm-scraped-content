import { PlaywrightCrawler } from 'crawlee';
import { extractContent } from './extractor.js';
import { convertToMarkdown } from './converter.js';

export class Scraper {
  public baseUrl: string;
  private crawler: PlaywrightCrawler;
  public results: Map<string, string> = new Map();

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.crawler = new PlaywrightCrawler({
      requestHandler: async ({ page, request, enqueueLinks }) => {
        console.log(`Processing ${request.url}...`);
        
        const html = await page.content();
        const extractedHtml = extractContent(html, request.url);
        
        if (extractedHtml) {
          const markdown = convertToMarkdown(extractedHtml);
          this.results.set(request.url, markdown);
        }

        // Enqueue all links on the current page that match the base URL
        await enqueueLinks({
          globs: [`${this.baseUrl}/**`],
          transformRequestFunction: (request) => {
            // Exclude versions like 3.x, 2.x, 1.x
            if (/\/\d\.x\//.test(request.url)) {
              return false;
            }
            return request;
          },
        });
      },
    });
  }

  async run() {
    await this.crawler.run([this.baseUrl]);
  }
}
