import type { Metadata } from "next";
import Landing from "@/components/landing";
import { EMAIL, OG_IMAGE, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  alternateName: "Soumya",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  jobTitle: "Full Stack Developer",
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressCountry: "IN" },
  sameAs: SOCIAL_PROFILES,
};

// The root page is a single, fixed viewport — no scrolling in either axis.
// Scoped to this route: the style element is removed when the page unmounts.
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

const LandingPage = () => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: VIEWPORT_LOCK }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Landing />
    </>
  );
};

export default LandingPage;
