# Writing entries

Create one `.mdx` file per article in this directory. Its file name becomes the
URL slug, such as `first-post.mdx` → `/writing/first-post`.

```mdx
---
title: First post
description: A short summary for the writing index and search engines.
lead: A short introduction shown below the title on the article page.
status: draft
publishedAt: 2026-11-26
tags: []
---

Article content goes here.
```

Use `description` for the writing index and search result excerpt. Set `lead` if
you want a different introduction beneath the title on the article page. Set
`status` to `preview` to build a shareable page at
`/writing/preview/<slug>` that is excluded from the writing index and marked
`noindex`. Use this for feedback on drafts. Drafts and future dated posts are
available at this preview URL. Set `status` to `published` and choose a
`publishedAt` date; it appears in the writing index and gets its public URL
once that date arrives. `noindex` discourages search engines from listing a
page, but does not restrict access to anyone with its URL. Tags are available
in the schema but are not displayed yet.

## Social preview images

Generate a static Open Graph image from an entry's title with:

```sh
pnpm og:image attempting-to-write
```

The generator creates a minimal editorial title card using the site's fonts
and colors. It writes `public/og/writing/<slug>.png`, the path used by the
writing page's social metadata. Use `--force` only when you want to replace an
existing image.

Store images used by writing entries in the `images/` subdirectory, and import
them from an entry with a relative path such as
`import example from "./images/example.png";`.
