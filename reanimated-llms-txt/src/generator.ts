/**
 * Generates the content for llms.txt.
 */
export function generateLlmsTxt(summary: string, urls: string[]): string {
  let content = '# React Native Reanimated\n\n';
  content += `${summary}\n\n`;
  content += '## Documentation\n\n';
  
  for (const url of urls) {
    const title = extractTitleFromUrl(url);
    content += `- [${title}](${url})\n`;
  }
  
  return content.trim();
}

/**
 * Generates the content for llms-full.txt by concatenating all markdown results.
 */
export function generateLlmsFullTxt(results: Map<string, string>): string {
  let content = '# React Native Reanimated - Full Documentation\n\n';
  
  for (const [url, markdown] of results) {
    content += `\n---\n\n`;
    content += `Source: ${url}\n\n`;
    content += markdown;
    content += `\n`;
  }
  
  return content.trim();
}

function extractTitleFromUrl(url: string): string {
  try {
    const parts = url.split('/').filter(Boolean);
    const lastPart = parts[parts.length - 1];
    if (!lastPart || lastPart === 'docs') return 'Home';
    
    // Convert kebab-case to Title Case
    return lastPart
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  } catch {
    return url;
  }
}
