import { business } from "@/data/business";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";
import type { FaqItem } from "@/types";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${absoluteUrl()}/#business`,
    name: business.name,
    description: business.shortDescription,
    url: absoluteUrl(),
    telephone: business.phone.e164,
    image: absoluteUrl("/brand/logo.svg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.district,
      addressRegion: business.address.city,
      addressCountry: "TR",
    },
    areaServed: business.serviceArea.map((name) => ({
      "@type": "City",
      name,
    })),
    sameAs: [business.social.instagram.href],
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: absoluteUrl(),
    logo: absoluteUrl("/brand/logo.svg"),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phone.e164,
      contactType: "customer service",
      areaServed: "TR",
      availableLanguage: ["Turkish"],
    },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      "@type": "Organization",
      name: business.shortName,
    },
    publisher: {
      "@type": "Organization",
      name: business.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand/logo.svg"),
      },
    },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    inLanguage: siteConfig.language,
  };
}

export function serviceSchema(service: { title: string; shortDescription: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    serviceType: "Psikoteknik değerlendirme",
    url: absoluteUrl(`/hizmetler/${service.slug}`),
    provider: { "@id": `${absoluteUrl()}/#business` },
    areaServed: business.serviceArea.map((name) => ({ "@type": "City", name })),
  };
}
