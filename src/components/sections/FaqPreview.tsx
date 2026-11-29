import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { faqItems } from "@/data/faq";

export function FaqPreview() {
  const items = faqItems.slice(0, 5).map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    footer: item.needsVerification ? (
      <VerificationNote note={item.verificationNote} />
    ) : undefined,
  }));

  return (
    <section className="surface-organic py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <Reveal>
          <p className="eyebrow">SSS</p>
          <h2 className="text-section mt-4 max-w-[16ch] text-balance">
            Merak edilenlere sakin yanıtlar
          </h2>
          <p className="text-lede mt-4 max-w-lg">
            Mevzuat değişebilir; size özel durum için bizi arayın.
          </p>
          <div className="mt-8">
            <Accordion items={items} />
          </div>
          <Link
            href="/sikca-sorulan-sorular"
            className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold text-primary-green"
          >
            Tüm soruları gör
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={0.08} className="lg:sticky lg:top-28">
          <Illustration name="question" className="h-auto w-full" />
        </Reveal>
      </Container>
    </section>
  );
}
