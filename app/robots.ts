import type { MetadataRoute } from "next";

/**
 * While the build is a concept preview (NEXT_PUBLIC_PREVIEW=1) nothing is
 * crawlable, matching robots: noindex in the layout. At launch, with the flag
 * unset, the site opens up.
 */
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";
  return { rules: preview ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" } };
}
