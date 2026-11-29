---
name: publish-prep
description: Prepare a writing post for publication by reviewing its content, evaluating its title, drafting its description, and preparing a social meta image.
---

# Publish prep

Use this skill when the user asks to prepare a post in `src/content/writing/` for publication. The supplied file is the post to prepare; if no file is supplied, ask which post they mean.

## Workflow

1. Read the post and the writing collection conventions in `src/content/writing/README.md`, `src/content.config.ts`, and the relevant writing page/layout.
2. Run the `review-content` skill on the post and report its findings first. Its grammar-only editing boundary applies to the review portion of this workflow.
3. Audit the title before generating any image. Check that it accurately represents the post, is specific enough to be useful, and sounds like the author's voice. If it works, report that and continue. If it needs work, explain why and suggest a short list of alternatives.
4. When alternatives are suggested, show them with the current title and ask the user which one to use, including the option to keep the current title. Stop and wait for the user's answer before changing the title or generating the image. Do not treat silence as approval. After the user chooses, apply only the title they selected.
5. Draft a concise description based only on the post's actual content. Avoid keyword stuffing, generic claims, and details the post does not support. Show the proposed description and update the frontmatter `description` when the user asked to prepare the post, unless they ask for suggestions only.
6. Only after the title audit and any required title decision are complete, prepare a minimal editorial title card for the post with the local Satori generator: `pnpm og:image <slug>`. It saves a static PNG to `public/og/writing/<slug>.png`. This is a typography-only treatment for posts without an article image; do not invent decorative or illustrative imagery. Do not overwrite a custom existing image without checking with the user; the script refuses to overwrite unless `--force` is supplied.
7. Inspect how the writing page publishes its description and social metadata. The current content schema has no image field, and the shared layout should be checked for Open Graph/Twitter tags. Report any wiring needed to make the generated image appear in share previews; do not imply that creating the image alone enables it.
8. Summarize the review findings, title assessment and options, description used, image path/status, and any remaining publication metadata or wiring work.

## Image generation guidance

- Keep the image template consistent with the site's visual identity and legible at social preview sizes. Use the post title and site identity; avoid adding article claims or decorative imagery that misrepresents the post.
- Keep rendering deterministic and generate a static PNG during local authoring, not at request time.
- If the generator is unavailable, do not claim an image was generated. Explain the missing tool and propose the smallest project change needed.
- Do not add a dependency or implement a new generator as part of ordinary post preparation unless the user asks for that implementation.

## Editing boundaries

- The review portion follows `review-content`: it may correct clear grammar only; all other prose changes are suggestions.
- Publish preparation authorizes updating the post's description because generating a description is part of this skill. Preserve the author's meaning and voice, and show the exact description in the report.
- Do not change the post title, status, date, tags, links, or body based on a recommendation alone. Make other changes only when the user explicitly requests them.
- Do not publish, deploy, or change external content.
