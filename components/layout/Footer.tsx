import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/site-config";
import { categories } from "@/data/categories";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.6 9.87v-6.98H7.9V12h2.5V9.8c0-2.47 1.47-3.84 3.72-3.84 1.08 0 2.2.19 2.2.19v2.42h-1.24c-1.22 0-1.6.76-1.6 1.54V12h2.72l-.44 2.89h-2.28v6.98A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-rose-100)] bg-[var(--color-beige-50)]">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-ink-soft)]">
            {siteConfig.slogan}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-ink)] ring-1 ring-[var(--color-rose-200)] transition-colors hover:text-[var(--color-champagne-700)]"
            >
              <FacebookIcon />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-ink)] ring-1 ring-[var(--color-rose-200)] transition-colors hover:text-[var(--color-champagne-700)]"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-base text-[var(--color-ink)]">Navigation</h4>
          <ul className="space-y-3 text-sm text-[var(--color-ink-soft)]">
            <li><Link href="/" className="hover:text-[var(--color-champagne-700)]">Accueil</Link></li>
            <li><Link href="/histoire" className="hover:text-[var(--color-champagne-700)]">Notre histoire</Link></li>
            <li><Link href="/collections" className="hover:text-[var(--color-champagne-700)]">Collections</Link></li>
            <li><Link href="/produits" className="hover:text-[var(--color-champagne-700)]">Produits</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--color-champagne-700)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-base text-[var(--color-ink)]">Collections</h4>
          <ul className="space-y-3 text-sm text-[var(--color-ink-soft)]">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat.slug}>
                <Link href={`/collections/${cat.slug}`} className="hover:text-[var(--color-champagne-700)]">
                  {cat.nom}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-base text-[var(--color-ink)]">Coordonnées</h4>
          <ul className="space-y-4 text-sm text-[var(--color-ink-soft)]">
            <li className="flex gap-3 rounded-3xl bg-white/80 p-4 ring-1 ring-[var(--color-rose-100)]">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--color-champagne-600)]" />
              <span>
                {siteConfig.adresse.ligne1}, {siteConfig.adresse.ligne2}, {siteConfig.adresse.ligne3}, {siteConfig.adresse.ville}, {siteConfig.adresse.pays}
              </span>
            </li>
            <li className="flex gap-3 rounded-3xl bg-white/80 p-4 ring-1 ring-[var(--color-rose-100)]">
              <Phone size={18} className="mt-0.5 shrink-0 text-[var(--color-champagne-600)]" />
              <a href={`tel:${siteConfig.telephone}`} className="hover:text-[var(--color-champagne-700)]">
                {siteConfig.telephoneAffichage}
              </a>
            </li>
            <li className="flex gap-3 rounded-3xl bg-white/80 p-4 ring-1 ring-[var(--color-rose-100)]">
              <Clock size={18} className="mt-0.5 shrink-0 text-[var(--color-champagne-600)]" />
              <span>{siteConfig.horaires.jours} · {siteConfig.horaires.heures}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-[var(--color-rose-100)] py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-[var(--color-ink-soft)] sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.nom}. Tous droits réservés.</p>
          <p>Conçu avec élégance à N&apos;Djamena, Tchad.</p>
        </Container>
      </div>
    </footer>
  );
}
