"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelId = useId();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-500",
        scrolled
          ? "border-border bg-white/90 shadow-[var(--shadow-soft)] backdrop-blur-xl"
          : "border-border bg-white",
      )}
    >
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-0.5 xl:gap-1 lg:flex" aria-label="Ana menü">
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`) ||
                  item.children?.some(
                    (c) => pathname === c.href || pathname.startsWith(`${c.href}/`),
                  );

            if (item.children?.length) {
              return (
                <div key={item.label} className="group relative">
                  <button
                    type="button"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition",
                      active
                        ? "bg-sage text-primary-green"
                        : "text-primary-dark/80 hover:bg-sage/70 hover:text-primary-dark",
                    )}
                    aria-haspopup="menu"
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 opacity-60 transition group-hover:rotate-180" />
                  </button>
                  <div className="invisible absolute left-0 top-full z-20 min-w-56 translate-y-2 pt-2 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="rounded-2xl border border-border bg-white p-2 shadow-[var(--shadow-soft)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3 py-2.5 text-sm text-primary-dark/85 transition hover:bg-sage hover:text-primary-green"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition",
                  active
                    ? "bg-sage text-primary-green"
                    : "text-primary-dark/80 hover:bg-sage/70 hover:text-primary-dark",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={business.whatsapp.url}
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
            target="_blank"
            rel="noopener noreferrer"
          >
            Randevu Al
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-white lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={panelId}
            className="fixed inset-x-0 top-[var(--header-h)] z-40 border-t border-border bg-bg md:top-[calc(var(--header-h)+2.5rem)] lg:hidden"
            style={{
              height:
                "calc(100dvh - var(--header-h) - env(safe-area-inset-bottom))",
            }}
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-full flex-col gap-2 overflow-y-auto px-4 py-6 pb-28">
              {mainNav.map((item) => {
                if (item.children?.length) {
                  const isOpen = expanded === item.label;
                  return (
                    <div key={item.label} className="rounded-3xl bg-white p-2 hairline">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-semibold"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpanded((prev) => (prev === item.label ? null : item.label))
                        }
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "size-4 transition",
                            isOpen && "rotate-180 text-primary-green",
                          )}
                        />
                      </button>
                      {isOpen ? (
                        <div className="space-y-1 px-2 pb-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block rounded-2xl px-4 py-3 text-sm text-secondary hover:bg-sage hover:text-primary-dark"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-3xl bg-white px-5 py-4 text-base font-semibold hairline"
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-4 grid gap-3">
                <Button href={business.whatsapp.url} variant="whatsapp" size="lg" target="_blank" rel="noopener noreferrer">
                  WhatsApp ile Randevu
                </Button>
                <Button href={business.phone.telHref} variant="secondary" size="lg">
                  Hemen Ara
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
