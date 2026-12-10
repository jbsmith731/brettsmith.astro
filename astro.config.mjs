// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import mdx from "@astrojs/mdx";

import sitemap from "@astrojs/sitemap";

/** @type {import("@astrojs/mdx").MdxOptions["rehypePlugins"][number]} */
const externalLinksInNewTab = () => (tree) => {
  /** @param {{ type: string, tagName?: string, properties?: Record<string, any>, children?: any[] }} node */
  const visit = (node) => {
    if (node.tagName === "a" && node.properties) {
      const href = node.properties.href;
      if (typeof href === "string" && /^https?:\/\//i.test(href)) {
        node.properties.target = "_blank";
        node.properties.rel = ["noopener", "noreferrer"];
      }
    }

    for (const child of node.children ?? []) visit(child);
  };

  visit(tree);
};

// https://astro.build/config
export default defineConfig({
  site: "https://brettsmith.me",
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    mdx({ rehypePlugins: [externalLinksInNewTab] }),
    sitemap({
      filter: (page) => !page.startsWith("https://brettsmith.me/writing/preview/"),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: "tokyo-night",
    },
  },
});
