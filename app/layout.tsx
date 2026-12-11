import type { Metadata } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";
import { personal } from "@/data/personal";


const siteUrl = "https://navinaamuthan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Navina Ganapathy Amuthan | AI Product Manager · Dublin",
    template: "%s | Navina Ganapathy Amuthan",
  },
  description:
    "AI Product Manager in Dublin. TCD MSc Computer Science, Distinction. 4 production AI systems, 10,000+ users, 80% ML efficiency gain at e2open, top 0.5% at Google Cloud Agentic AI Hackathon. No sponsorship required.",
  keywords: [
    "Product Manager Dublin",
    "AI Product Dublin",
    "Software Engineer Dublin",
    "Data Product Manager Ireland",
    "Python SQL React",
    "Machine Learning Dublin",
    "Trinity College Dublin",
    "Navina Ganapathy Amuthan",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Navina Ganapathy Amuthan | I ship AI people can trust",
    description:
      "AI Product Manager in Dublin. Roadmap to production to audit: 4 production AI systems, 10,000+ users, 3 Fortune 500 clients. Trinity MSc, Distinction. No sponsorship required.",
    siteName: "Navina Ganapathy Amuthan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Navina Ganapathy Amuthan | I ship AI people can trust",
    description:
      "AI Product Manager in Dublin. Roadmap to production to audit: 4 production AI systems, 10,000+ users, 3 Fortune 500 clients. Trinity MSc, Distinction. No sponsorship required.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: ["AI Product Manager", "Solutions Engineer", "AI Strategy and Governance"],
  email: `mailto:${personal.email}`,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Dublin", addressCountry: "IE" },
  alumniOf: ["Trinity College Dublin", "Anna University"],
  sameAs: [personal.linkedin, personal.github],
  knowsAbout: [
    "Product Management",
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Platforms",
    "APIs",
    "SQL",
    "Python",
    "React",
    "Cloud",
    "Stakeholder Management",
  ],
};

export const viewport = { themeColor: "#F3EAD6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <a href="#main" className="skip-link">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
