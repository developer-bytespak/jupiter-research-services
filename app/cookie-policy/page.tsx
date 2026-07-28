import type { Metadata } from "next";
import LegalContent from "@/components/LegalContent";
import { legalPages } from "@/data/siteData";

const page = legalPages["cookie-policy"];

export const metadata: Metadata = {
  title: page.title,
  description: page.meta,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePage() {
  return <LegalContent page={page} />;
}
