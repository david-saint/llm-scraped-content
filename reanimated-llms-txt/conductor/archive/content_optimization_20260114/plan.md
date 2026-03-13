# Plan: Optimize Content Extraction and Documentation Completeness

This plan outlines the steps to ensure full coverage of Reanimated v4 documentation and refine the Markdown output quality.

## Phase 1: Completeness and Coverage [checkpoint: 7a5f7a0]
- [x] Task: Remove `maxRequestsPerCrawl` limits in `src/scraper.ts` 90880c6
- [x] Task: Refine `enqueueLinks` strategy to ensure exhaustive discovery of v4 docs e948aea
- [x] Task: Implement a check to exclude non-v4 documentation paths (v3, v2, v1) if present e948aea
- [x] Task: Conductor - User Manual Verification 'Phase 1: Completeness and Coverage' (Protocol in workflow.md) 7a5f7a0

## Phase 2: Content Cleaning and Formatting [checkpoint: 88c1805]

- [x] Task: Update `src/extractor.ts` to strip Docusaurus anchor links (`.hash-link` or invisible characters) 1585828

- [x] Task: Implement a post-processing step to identify and format Docusaurus Admonitions/Callouts db1b6f6

- [x] Task: Ensure all navigation elements (breadcrumbs, version pickers) are strictly excluded from the `extractedHtml` f49fde1

- [x] Task: Conductor - User Manual Verification 'Phase 2: Content Cleaning and Formatting' (Protocol in workflow.md) 88c1805

## Phase 3: Final Integration and Output
- [x] Task: Update `src/index.ts` to handle larger volumes of data efficiently (memory check) c781f52
- [x] Task: Run a full crawl and verify the integrity of the generated `llms-full.txt` cf4e1e2
- [x] Task: Conductor - User Manual Verification 'Phase 3: Final Integration and Output' (Protocol in workflow.md) cf4e1e2
