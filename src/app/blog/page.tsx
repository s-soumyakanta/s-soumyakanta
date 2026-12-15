import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPosts, SITE_URL } from "@/lib/posts";
import { OG_IMAGE } from "@/lib/site";
import BlogShell from "./blog-shell";
import styles from "./ss-blog.module.css";

const TITLE = "Blog — S Soumyakanta";
const DESCRIPTION = "Notes from S Soumyakanta on building software: backend, Go, AI and the web.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/blog/`,
    types: { "application/rss+xml": `${SITE_URL}/blog/rss.xml` },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog/`,
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <BlogShell
      back={{ href: "/", label: "Back home" }}
      intro={
        <>
          <h1 className={styles.title}>Blog</h1>
          <p className={styles.intro}>Notes on what I&apos;m building and learning.</p>
        </>
      }
    >
      {posts.length === 0 ? (
        <p className={styles.empty}>No posts yet. The first one is on its way.</p>
      ) : (
        <ul className={styles.list}>
          {posts.map((post) => (
            <li key={post.slug} className={styles.item}>
              <Link className={styles.itemLink} href={`/blog/${post.slug}`}>
                <time className={styles.itemDate} dateTime={post.publishedAt}>
                  {formatDate(post.publishedAt)}
                </time>
                <h2 className={styles.itemTitle}>
                  {post.title}
                  {post.draft && <span className={styles.draft}>Draft</span>}
                </h2>
                <p className={styles.itemDesc}>{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </BlogShell>
  );
}
