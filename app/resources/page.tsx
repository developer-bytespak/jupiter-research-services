import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Jupiter Research Services resources are being prepared. Contact our team for information in the meantime.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <ComingSoon
      eyebrow="Support"
      title="Resources"
      message="Helpful resources and documentation are on the way. For specific information about our services, please reach out to our team."
    />
  );
}
