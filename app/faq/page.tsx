import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Jupiter Research Services are being prepared. Contact our team with any questions.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <ComingSoon
      eyebrow="Support"
      title="Frequently Asked Questions"
      message="We're putting together answers to the questions we hear most often. In the meantime, our team is glad to answer anything directly."
    />
  );
}
