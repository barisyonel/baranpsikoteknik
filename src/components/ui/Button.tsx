import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white hover:bg-[#1a43a0] shadow-[var(--shadow-lift)] hover:-translate-y-0.5",
  secondary:
    "bg-white text-ink ring-1 ring-ink/12 hover:ring-ink/30",
  ghost: "bg-transparent text-primary-dark hover:bg-white/50",
  whatsapp:
    "bg-[#1FAF5A] text-white hover:bg-[#18964c] shadow-[var(--shadow-lift)]",
};

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  size?: "md" | "lg" | "sm";
};

type ButtonProps = BaseProps &
  (
    | ({ href: string } & Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        "href" | "className" | "children"
      >)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:scale-[0.98]",
    size === "lg" && "min-h-14 px-8 text-base",
    size === "md" && "min-h-12 px-6 text-sm",
    size === "sm" && "min-h-10 px-4 text-sm",
    variants[variant],
    className,
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} type={buttonRest.type ?? "button"} {...buttonRest}>
      {children}
    </button>
  );
}
