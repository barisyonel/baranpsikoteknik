import Link from "next/link";
import { notFound } from "next/navigation";
import { Illustration, type IllustrationName } from "@/components/illustrations/Illustration";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingSchema, breadcrumbSchema } from "@/components/seo/schemas";
import { Container } from "@/components/ui/Container";
import { blogPosts, getPostBySlug } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { formatDateTr } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

function renderContent(content: string) {
  return content.split("\n\n").map((block, index) => {
    if (block.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="mt-10 font-display text-2xl font-bold tracking-tight text-primary-dark"
        >
          {block.replace(/^##\s+/, "")}
        </h2>
      );
    }

    if (block.startsWith("**") && block.includes("**")) {
      return (
        <p key={index} className="mt-4 text-base leading-relaxed text-secondary">
          {block.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong key={i} className="font-semibold text-primary-dark">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return <span key={i}>{part}</span>;
          })}
        </p>
      );
    }

    if (block.startsWith("- ")) {
      const items = block.split("\n").filter((line) => line.startsWith("- "));
      return (
        <ul key={index} className="mt-4 list-disc space-y-2 pl-5 text-secondary">
          {items.map((item) => (
            <li key={item}>{item.replace(/^-\s+/, "")}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="mt-4 text-base leading-relaxed text-secondary">
        {block}
      </p>
    );
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          blogPostingSchema(post),
        ]}
      />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={`${formatDateTr(post.publishedAt)} · ${post.readingMinutes} dk okuma`}
      />
      <article className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="h-fit rounded-[var(--radius-xl)] bg-sage/70 p-6 lg:sticky lg:top-28">
            <Illustration
              name={post.illustration as IllustrationName}
              className="h-auto w-full"
            />
          </div>
          <div>
            <p className="text-lg leading-relaxed text-primary-dark/80">{post.excerpt}</p>
            <div className="mt-2">{renderContent(post.content)}</div>
            <p className="mt-10 text-sm text-secondary">
              <Link href="/blog" className="font-semibold text-primary-green">
                ← Tüm yazılara dön
              </Link>
            </p>
          </div>
        </Container>
      </article>
      <CtaBand />
    </>
  );
}
