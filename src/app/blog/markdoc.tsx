import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import React from "react";
import { bundledLanguages, codeToHtml, type BundledLanguage } from "shiki";
import styles from "./ss-blog.module.css";

const CODE_THEME = "github-dark-default";

// Highlighted at build time, so no highlighting JavaScript ships to readers.
async function CodeBlock({ content, language }: { content: string; language?: string }) {
  const lang = language && language in bundledLanguages ? (language as BundledLanguage) : "text";
  const html = await codeToHtml(content.replace(/\n$/, ""), { lang, theme: CODE_THEME });
  return (
    <div className={styles.code} data-language={lang === "text" ? undefined : lang}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

const textOf = (children: RenderableTreeNode[]): string =>
  children
    .map((child) =>
      typeof child === "string"
        ? child
        : child && typeof child === "object" && "children" in child
          ? textOf(child.children as RenderableTreeNode[])
          : "",
    )
    .join("");

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const config: Config = {
  nodes: {
    fence: {
      render: "CodeBlock",
      attributes: {
        content: { type: String },
        language: { type: String },
      },
    },
    // Headings get ids so a section can be linked to directly.
    heading: {
      children: ["inline"],
      attributes: { level: { type: Number, required: true } },
      transform(node, cfg) {
        const children = node.transformChildren(cfg);
        return new Markdoc.Tag(
          `h${node.attributes.level}`,
          { id: slugify(textOf(children)) },
          children,
        );
      },
    },
    link: {
      children: ["strong", "em", "s", "code", "text", "tag"],
      attributes: { href: { type: String, required: true }, title: { type: String } },
      transform(node, cfg) {
        const attributes = node.transformAttributes(cfg);
        const external = /^https?:\/\//.test(String(attributes.href));
        return new Markdoc.Tag(
          "a",
          external ? { ...attributes, target: "_blank", rel: "noopener noreferrer" } : attributes,
          node.transformChildren(cfg),
        );
      },
    },
  },
};

export function PostBody({ node }: { node: Node }) {
  const tree = Markdoc.transform(node, config);
  return <>{Markdoc.renderers.react(tree, React, { components: { CodeBlock } })}</>;
}
