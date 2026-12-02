import { cva, type VariantProps } from "cva";
import { cn } from "../helpers/cn";

export const text = cva([], {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      default: "text-base leading-[1.4]",
      lg: "text-lg leading-snug",
      xl: "text-xl leading-tight",
    },
    weight: {
      regular: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
    },
    color: {
      primary: "text-text-primary",
      secondary: "text-text-muted",
      tertiary: "text-ds-neutral-600",
    },
    lineHeight: { small: "leading-[1.4]" },
  },
  defaultVariants: { size: "default", weight: "regular", color: "primary" },
});

export type TextVariants = VariantProps<typeof text>;

export const heading = cva("tracking-tight", {
  variants: {
    level: {
      h1: "text-3xl leading-[1.1] md:text-4xl md:leading-[1.05] font-normal",
      h2: "text-2xl leading-[1.1] md:text-3xl font-normal",
      h3: "text-xl leading-[1.1] md:text-2xl font-medium",
      h4: "text-lg leading-[1.15] md:text-xl font-medium",
      h5: "text-base leading-tight md:text-lg font-medium",
      h6: "text-base leading-tight font-semibold",
    },
    weight: {
      regular: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    color: {
      primary: "text-text-primary",
      secondary: "text-text-primary",
      tertiary: "text-text-muted",
    },
  },
  defaultVariants: { level: "h2", weight: "regular", color: "primary" },
});

export type HeadingVariants = VariantProps<typeof heading>;

export const label = "font-mono text-xs uppercase tracking-wider";

export const linkText = cva("transition-colors underline-offset-4", {
  variants: {
    underline: { initial: "underline", hover: "hover:underline" },
    color: {
      action: "text-accent hover:text-accent-hover active:text-accent-hover",
      primary: "text-text-primary hover:text-accent active:text-accent",
      inherit: "text-inherit",
    },
  },
});

export type LinkTextVariants = VariantProps<typeof linkText>;
