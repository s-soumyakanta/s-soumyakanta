import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Node } from "@markdoc/markdoc";
import { formatDate, getPost, getPosts, SITE_URL } from "@/lib/posts";
import { OG_IMAGE } from "@/lib/site";
import BlogShell from "../blog-shell";
import { PostBody } from "../markdoc";
import styles from "../ss-blog.module.css";

type Params = { params: Promise<{ slug: string }> };

// Every post is rendered at build time; unknown slugs are a 404.
export const dynamicParams = false;

// Static export refuses an empty list, so until the first post is published
// a placeholder path is built; it has no post, so it renders the 404 page.
const NO_POSTS_PLACEHOLDER = "_";

export async function generateStaticParams() {
  const posts = await getPosts();
  if (posts.length === 0) return [{ slug: NO_POSTS_PLACEHOLDER }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}/`;
  return {
    title: `${post.title} — S Soumyakanta`,
    description: post.description,
    keywords: [...post.tags],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: ["S Soumyakanta"],
      tags: [...post.tags],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [OG_IMAGE.url],
    },
    robots: post.draft ? { index: false, follow: false } : undefined,
  };
}

// ~225 words a minute, counting prose and code.
function readingMinutes(node: Node) {
  let words = 0;
  for (const child of node.walk()) {
    const text = child.attributes.content;
    if (typeof text === "string") words += text.split(/\s+/).filter(Boolean).length;
  }
  return Math.max(1, Math.round(words / 225));
}

export default async function PostPage({ params }: Params) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    url: `${SITE_URL}/blog/${post.slug}/`,
    keywords: post.tags.join(", "),
    image: `${SITE_URL}${OG_IMAGE.url}`,
    author: { "@type": "Person", name: "S Soumyakanta", url: `${SITE_URL}/` },
  };

  return (
    <BlogShell back={{ href: "/blog", label: "All posts" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article className={styles.article}>
        <header className={styles.postHeader}>
          <h1 className={styles.postTitle}>
            {post.title}
            {post.draft && <span className={styles.draft}>Draft</span>}
          </h1>
          <div className={styles.meta}>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <span>
                Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </span>
            )}
            <span>{readingMinutes(post.node)} min read</span>
          </div>
        </header>

        <div className={styles.prose}>
          <PostBody node={post.node} />
        </div>

        {post.tags.length > 0 && (
          <ul className={`${styles.tags} ${styles.postTags}`} aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </article>
    </BlogShell>
  );
}
