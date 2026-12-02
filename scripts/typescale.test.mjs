import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

const [variants, prose] = await Promise.all([
  readFile(new URL("../src/styles/text.styles.ts", import.meta.url), "utf8"),
  readFile(new URL("../src/styles/prose.css", import.meta.url), "utf8"),
]);

const variantRules = new Map(
  [...variants.matchAll(/^\s+h([1-6]): "([^"]+)"/gm)].map(([, level, classes]) => [
    level,
    classes,
  ]),
);

const proseRules = new Map();
for (const [, level, declarations] of prose.matchAll(
  /\.prose :where\(h([1-6])\) \{([^}]+)\}/g,
)) {
  const rules = proseRules.get(level) ?? [];
  rules.push(declarations);
  proseRules.set(level, rules);
}

const declaration = (rules, property) => {
  for (let index = rules.length - 1; index >= 0; index -= 1) {
    const match = rules[index].match(new RegExp(`${property}:\\s*([^;]+);`));
    if (match) return match[1].trim();
  }
  return undefined;
};

const expectedToken = (classes, prefix, breakpoint = "") => {
  const token = classes
    .split(/\s+/)
    .find((part) => part.startsWith(`${breakpoint}${prefix}-`));
  if (!token) return undefined;
  const value = token.slice(`${breakpoint}${prefix}-`.length);
  if (prefix === "text") return `var(--text-${value})`;
  if (value === "tight") return "var(--leading-tight)";
  const arbitrary = value.match(/^\[(.+)\]$/);
  return arbitrary ? arbitrary[1] : `var(--leading-${value})`;
};

describe("blog prose heading scale", () => {
  it("matches shared heading variant sizes and leading", () => {
    for (let level = 1; level <= 6; level += 1) {
      const classes = variantRules.get(String(level));
      const rules = proseRules.get(String(level));
      expect(classes, `missing h${level} CVA variant`).toBeTruthy();
      expect(rules?.length, `missing h${level} prose rule`).toBeTruthy();

      for (const [breakpoint, ruleIndex] of [["", 0], ["md:", 1]]) {
        const effectiveRules = rules.slice(0, ruleIndex + 1);
        const size =
          expectedToken(classes, "text", breakpoint) ??
          expectedToken(classes, "text");
        const leading =
          expectedToken(classes, "leading", breakpoint) ??
          expectedToken(classes, "leading");

        expect(
          declaration(effectiveRules, "font-size"),
          `h${level} ${breakpoint || "base"} size`,
        ).toBe(size);
        expect(
          declaration(effectiveRules, "line-height"),
          `h${level} ${breakpoint || "base"} leading`,
        ).toBe(leading);
      }
    }
  });
});
