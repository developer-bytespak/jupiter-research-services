import type { Metadata } from "next";
import LegalContent from "@/components/LegalContent";
import { legalPages } from "@/data/siteData";

const page = legalPages["terms-and-conditions"];

export const metadata: Metadata = {
  title: page.title,
  description: page.meta,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return <LegalContent page={page} />;
}
