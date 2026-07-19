"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Heart, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { getWhatsAppLink, getGeneralWhatsAppMessage } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/histoire", label: "Notre histoire" },
  { href: "/collections", label: "Collections" },
  { href: "/produits", label: "Produits" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-white/90 shadow-[0_4px_24px_-8px_rgba(120,90,60,0.15)] backdrop-blur-md"
          : "bg-white/60 backdrop-blur-sm"
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-champagne-700)]",
                pathname === link.href && "text-[var(--color-champagne-700)]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/favoris"
            aria-label="Mes favoris"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-rose-200)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-rose-50)]"
          >
            <Heart size={18} />
          </Link>
          <a
            href={getWhatsAppLink(getGeneralWhatsAppMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebc59]"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-rose-200)] text-[var(--color-ink)] lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[var(--color-rose-100)] bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-rose-50)]",
                    pathname === link.href && "bg-[var(--color-rose-50)] text-[var(--color-champagne-700)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/favoris"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[var(--color-ink-soft)] hover:bg-[var(--color-rose-50)]"
              >
                <Heart size={16} />
                Mes favoris
              </Link>
              <a
                href={getWhatsAppLink(getGeneralWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle size={16} />
                Contacter sur WhatsApp
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
