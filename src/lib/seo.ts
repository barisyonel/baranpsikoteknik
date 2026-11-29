import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { business } from "@/data/business";
import { absoluteUrl } from "@/lib/utils";

type BuildMetaInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path = "",
  image = "/brand/og-default.svg",
  type = "website",
  noIndex = false,
}: BuildMetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle =
    title === siteConfig.shortName
      ? `${business.shortName} | Tarsus Psikoteknik`
      : `${title} | ${business.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: business.name,
      locale: siteConfig.locale,
      type,
      images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteUrl(image)],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
