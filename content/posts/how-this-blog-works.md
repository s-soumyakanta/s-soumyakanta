---
title: How this blog works
description: >-
  Posts are Markdown files in the site's GitHub repo. Pushing one rebuilds
  the site with the new post.
publishedAt: 2026-12-15
draft: true
tags:
  - meta
---
This post is a draft, so it only shows up while running the site locally with `npm run dev`. Use it as a reference for writing posts, then delete it.

## Writing a post

1. Add a file to `content/posts/`. The file name becomes the address, so `my-first-post.md` is published at `/blog/my-first-post/`.
2. Start it with the header block you see at the top of this file: `title`, `description`, `publishedAt`, and optionally `updatedAt`, `draft` and `tags`.
3. Write the post in Markdown below the header.

## Publishing

Set `draft: false` (or remove the line) and push to `main`. GitHub Actions rebuilds the site and the post is live a minute or two later. If a header field is missing or wrong, the build fails and names the file, and the live site stays as it was.

Images go in `public/images/posts/` and are linked as `![Alt text](/images/posts/my-image.png)`.

## What Markdown supports

Headings, **bold**, *italic*, [links](https://www.s-soumyakanta.com), lists, quotes, tables, images and `inline code`.

> Quotes look like this.

Code blocks are highlighted when the site builds. Name the language after the opening fence:

```go
package main

import "fmt"

func main() {
	fmt.Println("Hello from the blog")
}
```

| Field | What it's for |
| --- | --- |
| description | The post list, search results and link previews |
| tags | Topics shown under the post |
