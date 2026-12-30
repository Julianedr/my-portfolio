import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center rounded-full font-medium transition-[box-shadow,background-color,border-color] duration-200 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-text-on-accent hover:shadow-glow-violet disabled:bg-none disabled:bg-bg-elevated disabled:text-text-muted",
  secondary:
    "border border-border-strong text-text-primary hover:border-accent-primary hover:bg-bg-hover disabled:border-border-subtle disabled:text-text-muted",
  ghost: "text-text-primary hover:bg-bg-hover disabled:text-text-muted",
};

const sizes: Record<Size, string> = {
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base font-semibold",
};

type StyleProps = { variant?: Variant; size?: Size };

export const buttonStyles = ({ variant = "primary", size = "md" }: StyleProps = {}) =>
  cn(base, variants[variant], sizes[size]);

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}