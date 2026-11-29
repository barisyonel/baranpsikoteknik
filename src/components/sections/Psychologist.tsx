import { Illustration } from "@/components/illustrations/Illustration";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { business } from "@/data/business";

export function Psychologist() {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-2xl)] bg-sky/50 p-4 md:p-6">
            {business.psychologist.photoAvailable ? null : (
              <Illustration name="psychologist" className="h-auto w-full" />
            )}
            <p className="mt-3 text-center text-xs text-secondary">
              Gerçek fotoğraf sağlandığında bu alan güncellenecektir.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="eyebrow">Psikoloğumuzu tanıyın</p>
          <h2 className="text-section mt-4">{business.psychologist.name}</h2>
          <p className="mt-3 text-sm font-semibold text-primary-green">
            {business.psychologist.title}
          </p>
          <p className="text-lede mt-5 max-w-xl">{business.psychologist.bio}</p>
          {business.psychologist.needsVerification ? (
            <VerificationNote note={business.psychologist.verificationNote} />
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
