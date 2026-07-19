import { cn } from "@/lib/utils";
import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "whatsapp" | "outline";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  icon?: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-champagne-600)] text-white shadow-[0_18px_40px_-22px_rgba(212,175,55,0.45)] hover:bg-[var(--color-champagne-700)] hover:-translate-y-0.5",
  secondary:
    "bg-white text-[var(--color-ink)] border border-[var(--color-rose-200)] hover:bg-[var(--color-rose-50)] shadow-sm",
  whatsapp:
    "bg-[#25D366] text-white shadow-[0_14px_36px_-18px_rgba(37,211,102,0.55)] hover:bg-[#1ebc59] hover:-translate-y-0.5",
  outline:
    "border border-white/70 text-white hover:bg-white/10",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 whitespace-nowrap motion-reduce:transform-none";

export function Button({
  children,
  variant = "primary",
  className,
  icon,
  href,
  onClick,
  type = "button",
  target,
}: BaseProps & {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  target?: string;
}) {
  const classes = cn(baseStyles, variantStyles[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} target={target}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {icon}
      {children}
    </button>
  );
}
