#!/usr/bin/env node
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { createElement as h } from "satori/jsx";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../..",
);
const postsDir = path.join(root, "src/content/writing");
const outputDir = path.join(root, "public/og/writing");
const width = 1200;
const height = 630;

function parseArgs(args) {
  const options = { force: false };
  const positional = [];

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--output") {
      options.output = args[++index];
      if (!options.output || options.output.startsWith("--")) {
        throw new Error("--output requires a file path.");
      }
    } else if (arg === "--force") {
      options.force = true;
    } else if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      positional.push(arg);
    }
  }

  options.slug = positional[0];
  if (positional.length > 1) throw new Error("Provide one writing slug.");
  return options;
}

function parseTitle(frontmatter, filePath) {
  const match = frontmatter.match(/^title:\s*(.*)\s*$/m);
  if (!match || !match[1]) {
    throw new Error(`No title found in ${path.relative(root, filePath)}.`);
  }
  const raw = match[1].trim();
  if (raw.startsWith('"') && raw.endsWith('"')) {
    return raw.slice(1, -1).replaceAll('\\"', '"').replaceAll("\\n", " ");
  }
  if (raw.startsWith("'") && raw.endsWith("'")) {
    return raw.slice(1, -1).replaceAll("''", "'");
  }
  return raw;
}

function element(type, style, ...children) {
  return h(type, { style }, ...children);
}

function createTitleCard(title, logo) {
  return element(
    "div",
    {
      display: "flex",
      width: "100%",
      height: "100%",
      backgroundColor: "#f4f5f3",
      color: "#191c19",
      position: "relative",
    },
    element(
      "div",
      {
        display: "flex",
        position: "absolute",
        left: 72,
        top: 68,
        color: "#515751",
        fontFamily: "Fragment Mono",
        fontSize: 30,
        letterSpacing: 0.8,
      },
      "BRETT SMITH / WRITING",
    ),
    element(
      "div",
      {
        display: "flex",
        position: "absolute",
        left: 72,
        top: 232,
        maxWidth: 1000,
        fontSize: 78,
        fontWeight: 500,
        lineHeight: 1.04,
        letterSpacing: -2.7,
      },
      title,
    ),
    element(
      "div",
      {
        display: "flex",
        position: "absolute",
        left: 72,
        top: 530,
        width: 1056,
        alignItems: "center",
        justifyContent: "space-between",
      },
      h("img", {
        src: logo,
        style: { width: 32, height: 29, objectFit: "contain" },
      }),
      element(
        "span",
        {
          display: "flex",
          color: "#686e68",
          fontFamily: "Uncut Sans",
          fontSize: 30,
          fontWeight: 400,
        },
        "brettsmith.me",
      ),
    ),
  );
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help || !options.slug) {
    console.log(`Usage: pnpm og:image <slug> [--force] [--output <path>]

Generate a minimal editorial title card as a 1200×630 PNG.
The default file is public/og/writing/<slug>.png.`);
    if (!options.help) process.exitCode = 1;
    return;
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.slug)) {
    throw new Error("Use the kebab-case writing filename as the slug.");
  }

  const postPath = path.join(postsDir, `${options.slug}.mdx`);
  const markdown = await readFile(postPath, "utf8").catch(() => {
    throw new Error(`No writing post found for slug “${options.slug}”.`);
  });
  const frontmatter = markdown.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!frontmatter) throw new Error(`No frontmatter found in ${options.slug}.mdx.`);
  const title = parseTitle(frontmatter[1], postPath);
  const [uncutSans, fragmentMono] = await Promise.all([
    readFile(path.join(root, "src/assets/fonts/UncutSans-Variable.woff2")),
    readFile(path.join(root, "src/assets/fonts/FragmentMono-Regular.woff2")),
  ]);
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="18" viewBox="0 0 20 18"><path fill="#191c19" d="M0 17.16V0h8.328c3.576 0 5.448 1.392 5.448 4.32 0 2.112-1.248 3.168-2.664 3.648v.048c1.8.312 3.336 1.512 3.336 4.08 0 3.648-2.328 5.064-5.88 5.064zM4.32 6.936H7.2c1.2 0 2.16-.288 2.16-1.704S8.4 3.528 7.2 3.528H4.32zm0 6.696h3c1.8 0 2.712-.432 2.712-2.04S9.12 9.576 7.32 9.576h-3z"/><circle cx="18" cy="15" r="2" fill="#315fea"/></svg>`;
  const logo = `data:image/png;base64,${Buffer.from(
    new Resvg(logoSvg).render().asPng(),
  ).toString("base64")}`;
  const svg = await satori(createTitleCard(title, logo), {
    width,
    height,
    fonts: [
      { name: "Uncut Sans", data: uncutSans, weight: 500, style: "normal" },
      {
        name: "Fragment Mono",
        data: fragmentMono,
        weight: 400,
        style: "normal",
      },
    ],
  });
  const png = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    background: "#f4f5f3",
  })
    .render()
    .asPng();
  const outputPath = options.output
    ? path.resolve(process.cwd(), options.output)
    : path.join(outputDir, `${options.slug}.png`);

  await mkdir(path.dirname(outputPath), { recursive: true });
  if (!options.force) {
    try {
      await access(outputPath);
      throw new Error(
        `${path.relative(root, outputPath)} already exists. Use --force to replace it.`,
      );
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  await writeFile(outputPath, png);
  console.log(`Wrote ${path.relative(root, outputPath)}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
