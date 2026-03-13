import { expect, test, describe } from 'vitest';
import { generateLlmsTxt, generateLlmsFullTxt } from '../src/generator';

describe('Generator: llms.txt', () => {
  test('generateLlmsTxt should create a basic llms.txt content', () => {
    const summary = 'React Native Reanimated documentation for LLMs.';
    const urls = [
      'https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started',
      'https://docs.swmansion.com/react-native-reanimated/docs/api/animations/withTiming'
    ];
    
    const result = generateLlmsTxt(summary, urls);
    
    expect(result).toContain('# React Native Reanimated');
    expect(result).toContain(summary);
    expect(result).toContain('- [Getting Started](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started)');
    expect(result).toContain('- [WithTiming](https://docs.swmansion.com/react-native-reanimated/docs/api/animations/withTiming)');
  });

  test('generateLlmsTxt should handle home page correctly as "Home"', () => {
    const result = generateLlmsTxt('Summary', ['https://docs.swmansion.com/react-native-reanimated/docs']);
    expect(result).toContain('[Home](https://docs.swmansion.com/react-native-reanimated/docs)');
  });

  test('generateLlmsFullTxt should concatenate results', () => {
    const results = new Map([
      ['url1', '# Content 1'],
      ['url2', '# Content 2']
    ]);
    
    const result = generateLlmsFullTxt(results);
    
    expect(result).toContain('# React Native Reanimated - Full Documentation');
    expect(result).toContain('Source: url1');
    expect(result).toContain('# Content 1');
    expect(result).toContain('Source: url2');
    expect(result).toContain('# Content 2');
  });
});
