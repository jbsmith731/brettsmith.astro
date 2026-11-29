---
name: review-content
description: Review a supplied file or URL for grammar, clarity, links, and images, fixing grammar only unless the user approves other edits.
---

# Review content

Use this skill when the user asks to review, proofread, audit, or check content in a file or at a URL. The user may provide a local path, a web URL, or both. Review the specified content and its relevant repository context.

## Editing boundary

- Correct clear grammatical errors directly in the supplied local file and report each correction or summarize the types of corrections made.
- Do not rewrite, polish, restructure, fact-check by changing the text, or otherwise alter the author's content without explicit approval. This includes clarity and coherence suggestions: report the issue and offer a concrete suggestion without applying it.
- Fixing grammar does not authorize changing voice, meaning, claims, style, or wording that is merely a preference. When a proposed grammar correction could change meaning or tone, report it as a suggestion and ask before editing.
- Never edit remotely hosted content. Report suggested grammar corrections for a URL instead.
- Do not edit SEO fields, links, image references, alt text, headings, or other content as part of this review without approval. Grammar corrections are the sole automatic content edits.

## Review steps

1. Read the entire supplied content. For a repository file, inspect its collection schema, nearby examples, and rendering code as relevant. For a URL, open the page and inspect its content and rendered metadata. If the page cannot be accessed, state the limitation and review what is available without guessing.
2. Check grammar, spelling, punctuation, and usage. Correct clear grammatical errors in a local file, preserving the writer's voice and intended meaning. List or summarize the changes in the report.
3. Assess whether the content is coherent, understandable, and logically organized. Do not make these changes. Describe each material issue and give a specific suggested edit or clarification.
4. Check links and images. Verify link destinations when accessible; flag broken, redirected unexpectedly, unclear, or mismatched links. Check image references resolve, images load, and meaningful images have useful alt text (decorative images should not receive redundant descriptions). Report findings; do not change them.
5. Report findings under clear headings: **Grammar fixes made**, **Clarity and coherence**, and **Links and images**. Use “None found” when a category has no issues. Distinguish verified failures from checks that could not be completed. Keep suggestions separate from applied grammar corrections.

## Voice and tone

As the content collection grows, use established entries from the same collection as a guide to the writer's voice and tone when framing suggestions. Preserve that voice in grammar fixes. Do not treat existing examples as permission to rewrite content or perpetuate errors.


