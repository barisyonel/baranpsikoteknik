import Link from "next/link";
import { Illustration, type IllustrationName } from "@/components/illustrations/Illustration";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { Container } from "@/components/ui/Container";
import { blogPosts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { formatDateTr } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Blog",
  description:
    "Psikoteknik değerlendirme, hazırlık ve güvenli sürüş hakkında bilgilendirici yazılar. Tarsus Baran Psikoteknik blog.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <PageHero
        eyebrow="Bilgi merkezi"
        title="Blog"
        description="Psikoteknik süreci ve güvenli sürüş hakkında sade, faydalı içerikler."
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-white"
            >
              <div className="bg-sage/70 p-4">
                <Illustration
                  name={post.illustration as IllustrationName}
                  className="h-40 w-full"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold text-primary-green">
                  {post.category} · {formatDateTr(post.publishedAt)}
                </p>
                <h2 className="mt-2 font-display text-xl font-bold tracking-tight">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary-green">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-secondary">
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
