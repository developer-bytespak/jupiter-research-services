import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Explore career opportunities at Jupiter Research Services. Contact our team to learn more.",
  alternates: { canonical: "/career" },
};

export default function CareerPage() {
  return (
    <ComingSoon
      eyebrow="Who We Are"
      title="Career"
      message="We're always interested in connecting with passionate people who share our commitment to clinical trial supply excellence. Current openings will be listed here soon."
    />
  );
}
