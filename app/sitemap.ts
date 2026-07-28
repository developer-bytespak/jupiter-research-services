import type { MetadataRoute } from "next";
import { services } from "@/data/siteData";

const base = "https://www.jrsllc.com";

const staticRoutes = [
  "",
  "/about",
  "/standards-of-excellence",
  "/csr",
  "/career",
  "/services",
  "/global-market-access",
  "/contact",
  "/resources",
  "/faq",
  "/terms-and-conditions",
  "/privacy-policy",
  "/cookie-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = services.map((s) => `/services/${s.slug}`);
  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/services/") ? 0.8 : 0.7,
  }));
}
