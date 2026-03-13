# Product Guidelines - Reanimated LLMS Documentation

These guidelines define the stylistic and structural standards for the `llms.txt` and `llms-full.txt` files to ensure they are highly effective for AI consumption.

## Tone and Style
- **Technical and Concise:** Content should prioritize direct technical information and accuracy over narrative prose.
- **Minimalist:** Remove fluff, marketing language, and redundant introductory text.

## Link Handling
- **Link Preservation:** All original links to the Swmansion documentation (`https://docs.swmansion.com/react-native-reanimated/...`) must be preserved. This allows LLMs to reference the source or suggest that the user visit the web version for interactive elements.

## Formatting Standards
- **Code Blocks:** Use standard Markdown fenced code blocks with appropriate language identifiers (e.g., `javascript`, `typescript`, `tsx`).
- **Callouts (Notes/Warnings):** Convert original documentation callouts into standard Markdown blockquotes.
    - Example: `> **Warning:** Shared values should not be mutated directly.`
- **Hierarchy:** Maintain a clear logical structure using standard Markdown headers (`#`, `##`, `###`). The hierarchy should reflect the original documentation's organization to preserve context.

## Content Selection
- **Version Focus:** Strictly adhere to the latest stable version (Version 4) content.
- **Snippet Selection:** Prioritize short, self-contained, and idiomatic code examples that demonstrate core principles.
