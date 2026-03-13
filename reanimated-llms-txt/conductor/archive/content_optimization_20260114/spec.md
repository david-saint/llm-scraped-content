# Spec: Optimize Content Extraction and Documentation Completeness

This track focuses on ensuring the Reanimated v4 documentation scraper captures all relevant pages and produces clean, high-quality Markdown optimized for LLMs.

## Overview
The initial scraper implementation worked but was limited by crawl depth and contained several Docusaurus-specific artifacts (like anchor links in headers). This track will remove those limitations and refine the extraction logic.

## Functional Requirements
1. **Full Documentation Coverage:**
   - Remove `maxRequestsPerCrawl` limits to ensure every page in the v4 documentation is visited.
   - Implement a more robust enqueuing strategy to ensure all links under `/docs` are discovered and processed.
2. **Boilerplate and Artifact Removal:**
   - Strip Docusaurus-specific header anchor links (e.g., `[​](#...)`).
   - Filter out non-content UI elements like version pickers, breadcrumbs, and sidebars that might still be leaking into the output.
3. **Markdown Standardization:**
   - Convert Docusaurus "Admonitions" (Notes, Warnings, Tips) into standard Markdown blockquotes with bold labels (e.g., `> **Note:** ...`).
   - Ensure all internal links are resolved to absolute URLs pointing to the official documentation site.

## Acceptance Criteria
- Running the scraper produces an `llms-full.txt` that includes all v4 documentation pages.
- Headers in the Markdown files are clean and do not contain hidden anchor characters or links.
- Callouts/Notes are clearly formatted and readable in plain text.
- All links in the output are absolute and functional.

## Out of Scope
- Scraping versions of the documentation prior to v4.
- Creating a specialized UI for the scraper (staying with CLI).
