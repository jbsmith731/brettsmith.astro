import { getCollection } from "astro:content";

export async function getPublishedWriting(now = new Date()) {
  const entries = await getCollection(
    "writing",
    ({ data }) =>
      data.status === "published" &&
      data.publishedAt !== undefined &&
      data.publishedAt <= now,
  );

  return entries.sort(
    (a, b) =>
      (b.data.publishedAt?.getTime() ?? 0) -
      (a.data.publishedAt?.getTime() ?? 0),
  );
}

export function getPreviewWriting(now = new Date()) {
  return getCollection(
    "writing",
    ({ data }) =>
      data.status !== "published" ||
      data.publishedAt === undefined ||
      data.publishedAt > now,
  );
}
