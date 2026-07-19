"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "mb-10 max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-[var(--color-rose-100)] px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-3xl leading-tight text-[var(--color-ink)] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
