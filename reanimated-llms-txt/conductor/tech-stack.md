# Tech Stack - Reanimated LLMS Documentation

This project uses a Node.js-based toolset to scrape, process, and generate LLM-optimized documentation files.

## Core Technologies
- **Runtime:** Node.js (Latest LTS)
- **Language:** TypeScript
- **Package Manager:** pnpm

## Data Extraction & Processing
- **Scraper:** `crawlee` with `playwright` (or similar) to handle dynamic content on the documentation site.
- **HTML to Markdown:** `turndown` for consistent conversion of HTML elements to clean Markdown.
- **Parsing/Traversal:** `cheerio` for efficient manipulation of extracted HTML before conversion.
- **Testing:** `vitest` for unit and integration testing.

## Infrastructure & Workflow
- **Environment:** Local execution for on-demand generation.
- **Source Control:** Git (GitHub)
