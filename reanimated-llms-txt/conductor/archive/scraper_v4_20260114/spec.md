# Spec: Scraper and Generator for Reanimated v4

This track focuses on creating a Node.js/TypeScript tool to extract documentation from the React Native Reanimated v4 website and format it into LLM-optimized text files.

## Goals
- Scrape all relevant documentation pages from `https://docs.swmansion.com/react-native-reanimated/docs` (specifically for v4).
- Generate a summary file: `llms.txt`.
- Generate a comprehensive file: `llms-full.txt`.

## Requirements
- Use `crawlee` and `playwright` for crawling.
- Use `turndown` for HTML-to-Markdown conversion.
- Preserve all original documentation links.
- Format output with standard Markdown headers and code blocks.
- Remove redundant boilerplate and UI elements (sidebars, navbars, etc.).
