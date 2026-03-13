import { main } from './index.js';

const baseUrl = 'https://docs.swmansion.com/react-native-reanimated/docs';
const outputDir = './output';

main(baseUrl, outputDir).catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
