import type { Metadata } from "next";
import Contact from "@/components/ss-contact";
import { OG_IMAGE } from "@/lib/site";

const TITLE = "Contact — S Soumyakanta";
const DESCRIPTION =
  "Get in touch with S Soumyakanta, full stack developer: email contact@s-soumyakanta.com, or find me on GitHub and LinkedIn.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact/" },
  openGraph: { type: "website", url: "/contact/", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

// Locked to a single viewport, like the root page. Scoped to this route:
// the style element is removed when the page unmounts.
const VIEWPORT_LOCK = `
  html {
    color-scheme: dark;
    background: #0a0a0a;
  }
  html, body {
    height: 100%;
    max-width: 100%;
    overflow: hidden;
    overscroll-behavior: none;
    background: #0a0a0a;
  }
`;

const Page = () => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: VIEWPORT_LOCK }} />
      <Contact />
    </>
  );
};

export default Page;
