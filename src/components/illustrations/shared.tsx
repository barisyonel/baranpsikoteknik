import type { ReactNode, SVGProps } from "react";

export type IlluProps = SVGProps<SVGSVGElement> & {
  title?: string;
};

/** Alan × Calm inspired brand palette for SVG illustrations */
export const palette = {
  dark: "#0C1E45",
  green: "#1F4FB5",
  greenDeep: "#173C8C",
  mint: "#BFD3F5",
  sage: "#EAF0FA",
  sky: "#DCE6F7",
  skyDeep: "#9DB8E6",
  peach: "#F7D77A",
  lavender: "#E1E6F4",
  cream: "#F3F6FB",
  white: "#FFFFFF",
  secondary: "#55627A",
  skin: "#E8C4A8",
  skinShadow: "#D4A888",
  hair: "#2A3340",
  road: "#1B2A4A",
} as const;

export function IlluFrame({
  title,
  children,
  className,
  viewBox = "0 0 480 400",
  ...props
}: IlluProps & { children: ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      className={className}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
