import { expect, test } from 'vitest';
import { getProjectName } from '../src/main';

test('getProjectName returns the correct name', () => {
  expect(getProjectName()).toBe('Reanimated v4 Scraper');
});
