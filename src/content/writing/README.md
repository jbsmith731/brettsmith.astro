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
`status` to `published` and choose a `publishedAt` date to publish. Drafts
stay hidden from the writing index; outside production, their individual pages
are available by URL. Entries with a future publish date stay hidden. Tags are
available in the schema but are not displayed yet.

## Social preview images

Generate a static Open Graph image from an entry's title with:

```sh
pnpm og:image attempting-to-write
```

The generator creates a minimal editorial title card using the site's fonts
and colors. It writes `public/og/writing/<slug>.png`, the path used by the
writing page's social metadata. Use `--force` only when you want to replace an
existing image.
