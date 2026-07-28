import type { Metadata } from "next";
import LegalContent from "@/components/LegalContent";
import { legalPages } from "@/data/siteData";

const page = legalPages["privacy-policy"];

export const metadata: Metadata = {
  title: page.title,
  description: page.meta,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return <LegalContent page={page} />;
}
