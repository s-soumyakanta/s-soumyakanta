import type { Metadata } from "next";
import FlyHigh from "./fly-high";

// Private study checklist: kept out of search engines (robots.ts also
// disallows the path) and not listed in the sitemap.
export const metadata: Metadata = {
  title: "Fly High — S Soumyakanta",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function FlyHighPage() {
  return <FlyHigh />;
}
