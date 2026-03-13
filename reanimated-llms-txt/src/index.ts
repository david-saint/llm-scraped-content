import { Scraper } from './scraper.js';
import { generateLlmsTxt, generateLlmsFullTxt } from './generator.js';
import { writeFile, mkdir } from 'fs/promises';
import { dirname } from 'path';

export async function main(baseUrl: string, outputDir: string) {
  const scraper = new Scraper(baseUrl);
  
  console.log(`Starting crawl of ${baseUrl}...`);
  await scraper.run();
  
  console.log(`Crawl finished. Found ${scraper.results.size} pages.`);
  
  // Sort URLs for consistent output
  const sortedUrls = Array.from(scraper.results.keys()).sort();
  const sortedResults = new Map(
    sortedUrls.map(url => [url, scraper.results.get(url)!])
  );
  
  const summary = 'Comprehensive documentation for React Native Reanimated v4, optimized for Large Language Models (LLMs).';
  
  const llmsTxt = generateLlmsTxt(summary, sortedUrls);
  const llmsFullTxt = generateLlmsFullTxt(sortedResults);
  
  console.log(`Memory usage: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`);
  
  await mkdir(outputDir, { recursive: true });
  
  await writeFile(`${outputDir}/llms.txt`, llmsTxt);
  await writeFile(`${outputDir}/llms-full.txt`, llmsFullTxt);
  
  console.log(`Generated llms.txt and llms-full.txt in ${outputDir}`);
}
