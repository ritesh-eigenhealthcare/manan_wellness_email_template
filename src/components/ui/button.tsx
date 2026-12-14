import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "md" | "sm" | "icon";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-darker disabled:bg-hairline disabled:text-meta",
  secondary:
    "bg-white text-brand border border-brand hover:bg-brand-light disabled:border-hairline disabled:text-meta",
  ghost: "text-ink hover:bg-surface-hover disabled:text-meta",
  danger: "text-danger hover:bg-danger-light",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-sm gap-2",
  sm: "h-8 px-3 text-sm gap-1.5",
  icon: "h-8 w-8 justify-center",
};

export function Button({
  variant = "secondary",
  size = "md",
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      type="button"
      className={clsx(
        "inline-flex shrink-0 items-center rounded-full font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    />
  );
}
