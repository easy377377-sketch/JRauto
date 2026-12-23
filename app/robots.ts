import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data";

export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: ["/", "/api/fotos/"], disallow: ["/admin", "/api/", "/whatsapp"] }, sitemap: siteUrl() + "/sitemap.xml" };
}
