import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Notre histoire",
  description:
    "Découvrez l'histoire de Maman Parfaite Ronelyam, une maison née à N'Djamena, portée par la passion de la mode et de l'élégance africaine.",
};

export default function HistoirePage() {
  return (
    <div className="bg-[var(--color-blanc-casse)]">
      <section className="bg-[var(--color-beige-50)] py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] ring-1 ring-[var(--color-rose-200)] uppercase">
            Notre histoire
          </span>
          <h1 className="font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
            Une histoire d&apos;élégance, née à N&apos;Djamena
          </h1>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="relative mb-12 aspect-video w-full overflow-hidden rounded-3xl ring-1 ring-black/5">
            <Image
              src="/hero/maman-ronelyam.jpg"
              alt={siteConfig.nom}
              fill
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col gap-6 text-base leading-relaxed text-[var(--color-ink-soft)]">
            <p>
              Tout a commencé avec une conviction simple : chaque femme, chaque homme et
              chaque enfant mérite de se sentir beau, digne et élégant, peu importe le
              jour. C&apos;est cette conviction qui a donné naissance à{" "}
              <span className="font-semibold text-[var(--color-ink)]">
                Maman Parfaite Ronelyam
              </span>
              , au cœur de N&apos;Djamena, sur l&apos;axe animé du Petit Marché vers
              Pal-mal.
            </p>
            <p>
              Ce qui n&apos;était au départ qu&apos;un petit comptoir de vêtements et de
              pagnes est devenu, au fil des années et grâce à la fidélité de notre
              clientèle, une véritable maison de mode et de beauté. Vêtements, sacs,
              chaussures, pagnes, cosmétiques, parfums, bijoux : chaque catégorie a été
              pensée pour accompagner nos clientes et clients dans tous les moments de
              leur vie.
            </p>
            <p>
              Derrière chaque pièce sélectionnée, il y a un regard attentif, une
              exigence de qualité et un profond respect pour la culture et
              l&apos;élégance tchadiennes et africaines. Nous croyons que la mode n&apos;est
              pas seulement une question de tissus et de couleurs, mais une manière de
              raconter qui l&apos;on est.
            </p>
            <p>
              Aujourd&apos;hui, Maman Parfaite Ronelyam continue de grandir, portée par
              cette même passion des débuts : offrir à chacune et à chacun une élégance
              qui lui ressemble vraiment. Que vous soyez à N&apos;Djamena ou ailleurs,
              nous vous accueillons avec le même sourire et la même attention, en
              boutique comme sur WhatsApp.
            </p>
            <p className="font-serif text-lg italic text-[var(--color-champagne-700)]">
              &ldquo;{siteConfig.slogan}&rdquo;
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
