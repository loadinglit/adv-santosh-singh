import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://advsantoshsingh.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/#about`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/#practice`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/#experience`, lastModified: now, priority: 0.7 },
    { url: `${SITE_URL}/#testimonials`, lastModified: now, priority: 0.7 },
    { url: `${SITE_URL}/#contact`, lastModified: now, priority: 0.9 },
  ];
}
