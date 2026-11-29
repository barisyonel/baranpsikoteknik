"use client";

import { useState } from "react";
import { Illustration, type IllustrationName } from "@/components/illustrations/Illustration";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsOrbit() {
  const [active, setActive] = useState(skills[0].id);
  const current = skills.find((s) => s.id === active) ?? skills[0];

  return (
    <section className="py-20 md:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center before:hidden">Değerlendirilen beceriler</p>
          <h2 className="text-section mt-4 text-balance">
            Zihin ve hareket — birlikte okunan bir dil
          </h2>
          <p className="text-lede mt-4">
            Bilgilendirme amaçlıdır; gerçek bir test veya tanı aracı değildir.
            Bir beceriyi seçerek kısa açıklamasını görün.
          </p>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="relative mx-auto aspect-square max-w-md">
              <div className="absolute inset-0 rounded-full bg-sky/50" />
              <div className="absolute inset-8 rounded-full border border-dashed border-primary-green/25" />
              <div className="absolute inset-16 rounded-full bg-lavender/40" />
              <Illustration name="brain" className="relative z-10 h-full w-full p-6" />
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {skills.map((skill) => {
              const selected = skill.id === active;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setActive(skill.id)}
                  onFocus={() => setActive(skill.id)}
                  onClick={() => setActive(skill.id)}
                  className={cn(
                    "rounded-xl p-4 text-left transition duration-300",
                    selected
                      ? "bg-primary-dark text-white shadow-[var(--shadow-soft)]"
                      : "bg-sage/50 text-primary-dark hover:bg-white",
                  )}
                  aria-pressed={selected}
                >
                  <div className={cn("mb-2 h-14 w-20", selected && "opacity-90 brightness-110")}>
                    <Illustration
                      name={skill.illustration as IllustrationName}
                      className="h-full w-full"
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {skill.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      selected ? "text-white/75" : "text-secondary",
                    )}
                  >
                    {selected ? skill.description : "Seçerek keşfedin"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-secondary" aria-live="polite">
          Seçili: <span className="font-semibold text-primary-dark">{current.title}</span>
        </p>
      </Container>
    </section>
  );
}
