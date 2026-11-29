import Link from "next/link";
import { business } from "@/data/business";
import { cn } from "@/lib/utils";

/** Marka işareti: zihin (yay) + yol (perspektif şerit). Instagram logosundaki beyin + yol fikrinin sade hali. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="12" fill="#1F4FB5" />
      <path d="M11 22a13 13 0 0 1 26 0" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M24 11v6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".55" />
      <path d="M19 26 12 42h24l-7-16z" fill="#0C1E45" />
      <path d="M24 28v3.2M24 34.5v3.5" stroke="#F5B700" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={`${business.shortName} anasayfa`}
    >
      <LogoMark className="size-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.45rem] font-black tracking-[0.02em] [font-stretch:75%]",
            tone === "dark" ? "text-ink" : "text-white",
          )}
        >
          BARAN
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.62rem] font-bold tracking-[0.16em]",
            tone === "dark" ? "text-brand" : "text-soft-mint",
          )}
        >
          PSİKOTEKNİK
        </span>
      </span>
    </Link>
  );
}
