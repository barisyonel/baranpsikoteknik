import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Illustration, type IllustrationName } from "@/components/illustrations/Illustration";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { blogPosts } from "@/data/blog";
import { formatDateTr } from "@/lib/utils";

export function BlogPreview() {
  const [featured, ...rest] = blogPosts;
  const side = rest.slice(0, 2);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow">Bilgi merkezi</p>
            <h2 className="text-section mt-4 text-balance">
              Okumaya değer yazılar
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-display text-sm font-bold text-primary-green"
          >
            Tüm yazılar
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <article className="group grid overflow-hidden rounded-[var(--radius-xl)] bg-sage/60 md:grid-cols-2">
              <div className="p-4 md:p-6">
                <Illustration
                  name={featured.illustration as IllustrationName}
                  className="h-48 w-full transition duration-500 group-hover:scale-[1.03] md:h-full"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <p className="text-xs font-semibold text-primary-green">
                  {featured.category} · {formatDateTr(featured.publishedAt)}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance md:text-3xl">
                  <Link href={`/blog/${featured.slug}`} className="hover:text-primary-green">
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {featured.excerpt}
                </p>
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-5">
            {side.map((post, i) => (
              <Reveal key={post.slug} delay={0.05 * (i + 1)}>
                <article className="flex gap-4 rounded-[1.5rem] border border-border bg-white/70 p-4 transition hover:bg-white">
                  <div className="h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-sky/50">
                    <Illustration
                      name={post.illustration as IllustrationName}
                      className="h-full w-full"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary-green">
                      {post.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold tracking-tight">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary-green">
                        {post.title}
                      </Link>
                    </h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
