import fs from "node:fs";
import path from "node:path";
import Markdoc, { type Node } from "@markdoc/markdoc";
import { parse as parseYaml } from "yaml";

// Posts are Markdown files in content/posts/<slug>.md with a YAML header:
//
//   ---
//   title: My post
//   description: One or two sentences for the list, search and link previews.
//   publishedAt: 2026-12-15
//   updatedAt: 2026-12-20   # optional
//   draft: true             # optional; drafts show only in `npm run dev`
//   tags: [go, backend]     # optional
//   ---
//
// Everything is read at build time. A header with a missing or wrong field
// fails the build with the file name, rather than publishing a broken post.

const POSTS_DIR = path.join(process.cwd(), "content/posts");
const SHOW_DRAFTS = process.env.NODE_ENV === "development";
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export { SITE_URL } from "./site";

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string | null;
  tags: string[];
  draft: boolean;
};

type Post = PostSummary & { node: Node };

// YAML turns an unquoted 2026-12-15 into a Date; keep dates as YYYY-MM-DD.
const toDate = (value: unknown) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "");

function readPost(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const source = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const node = Markdoc.parse(source);
  const meta = (parseYaml(node.attributes.frontmatter ?? "") ?? {}) as Record<string, unknown>;

  const fail = (problem: string): never => {
    throw new Error(`content/posts/${file}: ${problem}`);
  };
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fail("file name must be lowercase words joined by hyphens, like my-first-post.md");
  }

  const title = typeof meta.title === "string" ? meta.title.trim() : "";
  const description = typeof meta.description === "string" ? meta.description.trim() : "";
  const publishedAt = toDate(meta.publishedAt);
  const updatedAt = meta.updatedAt == null ? null : toDate(meta.updatedAt);

  if (!title) fail("`title` is missing");
  if (!description) fail("`description` is missing");
  if (!DATE.test(publishedAt)) fail("`publishedAt` must be a date like 2026-12-15");
  if (updatedAt !== null && !DATE.test(updatedAt)) fail("`updatedAt` must be a date like 2026-12-15");
  if (meta.tags != null && !Array.isArray(meta.tags)) fail("`tags` must be a list");

  return {
    slug,
    title,
    description,
    publishedAt,
    updatedAt,
    tags: ((meta.tags as unknown[] | undefined) ?? []).map(String),
    draft: meta.draft === true,
    node,
  };
}

function readAll(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .filter((post) => SHOW_DRAFTS || !post.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getPosts(): Promise<PostSummary[]> {
  return readAll().map(({ node: _node, ...summary }) => summary);
}

export async function getPost(slug: string): Promise<Post | null> {
  return readAll().find((post) => post.slug === slug) ?? null;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
