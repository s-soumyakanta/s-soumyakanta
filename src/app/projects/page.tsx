// app/projects/page.tsx
import type { Metadata } from "next";
import SSProjects from "@/components/ss-projects";
import { OG_IMAGE } from "@/lib/site";

const TITLE = "Projects — S Soumyakanta";
const DESCRIPTION =
  "Touch Typing Online — a free typing speed test platform for SSC CGL, SSC CHSL and RRB NTPC aspirants, with a free typing certificate on completion.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.s-soumyakanta.com/projects/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.s-soumyakanta.com/projects/",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Touch Typing Online",
  url: "https://www.touchtyping.online/",
  image: "https://www.s-soumyakanta.com/touch-typing-certificate-s-soumyakanta.png",
  screenshot: "https://www.s-soumyakanta.com/touch-typing-certificate-s-soumyakanta.png",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any (Web)",
  description:
    "Free typing speed test platform for Indian government exam aspirants — SSC CGL, SSC CHSL and RRB NTPC — with a free typing certificate on completion.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  author: {
    "@type": "Person",
    name: "S Soumyakanta",
    url: "https://www.s-soumyakanta.com/",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SSProjects />
    </>
  );
}
