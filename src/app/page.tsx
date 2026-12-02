import Image from "next/image";
import { Clock, MapPin, MessageCircle, Truck, Wallet } from "lucide-react";
import { Parallax, Reveal } from "@/components/motion";
import { OpenNow } from "@/components/open-now";
import {
  faq,
  fullAddress,
  hoursTable,
  mapsEmbedUrl,
  mapsRouteUrl,
  site,
  testimonials,
  whatsappLink,
  type WhatsappContext,
} from "@/lib/site-config";

function Cta({
  context = "pedido",
  children,
  variant = "red",
  className = "",
}: {
  context?: WhatsappContext;
  children: React.ReactNode;
  variant?: "red" | "green" | "light";
  className?: string;
}) {
  const styles = {
    red: "bg-brand-red text-white hover:bg-brand-red-dark",
    green: "bg-brand-green text-white hover:bg-brand-green-dark",
    light: "bg-white text-brand-green-dark hover:bg-cream",
  }[variant];
  return (
    <a
      href={whatsappLink(context)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold shadow-sm transition-colors ${styles} ${className}`}
    >
      <MessageCircle className="size-5" aria-hidden />
      {children}
    </a>
  );
}

function Photo({
  src,
  alt,
  ratio,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  ratio: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-white shadow-md ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}

function Divider() {
  return (
    <div className="flex h-1.5 w-full" aria-hidden>
      <div className="flex-1 bg-brand-green" />
      <div className="flex-1 bg-white" />
      <div className="flex-1 bg-brand-red" />
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-red">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-ink/75">{children}</p>}
    </div>
  );
}

const dishes = [
  {
    name: "Frango a passarinho",
    text: "Bem temperado, frito na hora e servido em porção farta.",
    src: "/assets/comida_4.webp",
    alt: "Prato de frango a passarinho frito",
    ratio: "680/453",
  },
  {
    name: "Massa caseira com molho da casa",
    text: "Também vendemos massa fresca para levar para casa.",
    src: "/assets/comida_2.webp",
    alt: "Massa caseira recheada com molho de carne",
    ratio: "680/476",
  },
  {
    name: "Parmegiana",
    text: "Coberta de queijo derretido e molho de tomate.",
    src: "/assets/comida_1.webp",
    alt: "Parmegiana com queijo derretido",
    ratio: "680/465",
  },
  {
    name: "Bife com batata frita",
    text: "Acompanhado de salada, para o almoço de todo dia.",
    src: "/assets/comida_3.webp",
    alt: "Bife com batata frita e alface",
    ratio: "680/360",
  },
];

const navLinks = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#horarios", label: "Horários" },
  { href: "#eventos", label: "Eventos" },
  { href: "#onde-estamos", label: "Onde estamos" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  telephone: "+5511965791066",
  servesCuisine: ["Italiana", "Frango com polenta"],
  priceRange: "R$ 30 - R$ 50",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:30",
      closes: "16:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Monday",
      opens: "09:30",
      closes: "15:00",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#topo" aria-label="Restaurante Santo Antônio, início">
            <Image
              src="/assets/logo.png"
              alt="Restaurante Santo Antônio, Frango com Polenta"
              width={1774}
              height={887}
              sizes="128px"
              className="h-12 w-auto md:h-14"
              priority
            />
          </a>
          <nav aria-label="Principal" className="hidden gap-6 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink hover:text-brand-red"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <Cta context="pedido" className="!min-h-10 !px-4 !py-2 text-sm">
            <span className="hidden sm:inline">Pedir no WhatsApp</span>
            <span className="sm:hidden">Pedir</span>
          </Cta>
        </div>
      </header>

      <main id="topo" className="flex-1 pb-20 md:pb-0">
        {/* Hero */}
        <section className="relative overflow-hidden bg-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-green">
                Rota do Frango com Polenta · Batistini, São Bernardo do Campo
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
                Frango com polenta de verdade, do jeito que a família come
                desde {site.since}.
              </h1>
              <p className="mt-5 text-lg text-ink/80">
                Massas caseiras, frango a passarinho temperado e polenta
                crocante, servidos em porções fartas. Peça para entrega ou
                venha almoçar com a gente.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Cta context="pedido">Pedir pelo WhatsApp</Cta>
                <a
                  href="#cardapio"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-brand-green px-6 py-3 text-base font-semibold text-brand-green-dark hover:bg-brand-green hover:text-white"
                >
                  Ver cardápio
                </a>
              </div>
            </div>
            <div className="relative">
              <Parallax distance={24}>
                <Photo
                  src="/assets/comida_1.webp"
                  alt="Parmegiana com queijo derretido sendo servida"
                  ratio="680/465"
                  sizes="(min-width: 768px) 560px, 100vw"
                  priority
                />
              </Parallax>
              <Parallax
                distance={-16}
                className="absolute -bottom-6 -left-2 w-2/5 md:-left-8"
              >
                <Photo
                  src="/assets/logo.webp"
                  alt="Fachada do Restaurante Santo Antônio"
                  ratio="680/382"
                  sizes="240px"
                  className="border-4 border-cream"
                />
              </Parallax>
            </div>
          </div>
        </section>
        <Divider />

        {/* Faixa rápida */}
        <section aria-label="Informações rápidas" className="bg-brand-green-dark text-white">
          <ul className="mx-auto grid max-w-6xl gap-3 px-4 py-5 text-sm font-medium md:grid-cols-3 md:text-base">
            <li className="flex items-center gap-2 md:justify-center">
              <Clock className="size-5 shrink-0" aria-hidden />
              <OpenNow />
            </li>
            <li className="flex items-center gap-2 md:justify-center">
              <Truck className="size-5 shrink-0" aria-hidden />
              Entrega e retirada
            </li>
            <li className="flex items-center gap-2 md:justify-center">
              <Wallet className="size-5 shrink-0" aria-hidden />
              {site.priceRange}
            </li>
          </ul>
        </section>

        {/* História */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Reveal>
              <Photo
                src="/assets/logo.webp"
                alt="Fachada do Restaurante Santo Antônio iluminada"
                ratio="680/382"
                sizes="(min-width: 768px) 520px, 100vw"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
                Uma casa de família, no mesmo espírito desde o começo.
              </h2>
              <p className="mt-4 text-lg text-ink/80">
                O Santo Antônio faz parte da antiga Rota do Frango com Polenta.
                Mudamos de endereço, mas a receita, a polenta crocante e o
                atendimento atencioso continuam os mesmos. Desde {site.since}.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {["Frango a passarinho", "Polenta crocante", "Massas caseiras"].map(
                  (s) => (
                    <li
                      key={s}
                      className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-green-dark shadow-sm"
                    >
                      {s}
                    </li>
                  ),
                )}
              </ul>
            </Reveal>
          </div>
        </section>
        <Divider />

        {/* Cardápio */}
        <section id="cardapio" className="bg-white px-4 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle eyebrow="Cardápio" title="O que você encontra à mesa.">
                Pratos tradicionais, feitos para dividir com a família.
              </SectionTitle>
            </Reveal>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {dishes.map((d, i) => (
                <li key={d.name}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <article className="h-full overflow-hidden rounded-2xl bg-cream shadow-sm">
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={d.src}
                          alt={d.alt}
                          fill
                          sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-xl font-bold text-ink">
                          {d.name}
                        </h3>
                        <p className="mt-2 text-ink/75">{d.text}</p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <Cta context="cardapio" variant="green">
                Receber cardápio completo no WhatsApp
              </Cta>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <Reveal>
            <SectionTitle eyebrow="Avaliações" title="O que os clientes dizem." />
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <li key={t.author}>
                <Reveal delay={i * 0.08} className="h-full">
                  <figure className="h-full rounded-2xl border-l-4 border-brand-red bg-white p-6 shadow-sm">
                    <blockquote className="text-lg text-ink">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-4 text-sm text-ink/70">
                      <strong className="text-ink">{t.author}</strong> · {t.role}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* O lugar */}
        <section className="bg-brand-green-dark px-4 py-16 text-white md:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="mx-auto max-w-2xl text-center font-display text-3xl font-bold md:text-4xl">
                Salão simples, bem cuidado e feito para a família toda.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-white/85">
                Mesas postas, atendimento simpático e cardápio para o almoço de
                domingo ou o encontro em grupo.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Reveal>
                <Photo
                  src="/assets/almoco_1.webp"
                  alt="Salão do restaurante com mesas postas e clientes almoçando"
                  ratio="680/382"
                  sizes="(min-width: 768px) 540px, 100vw"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <Photo
                  src="/assets/almoco_2.webp"
                  alt="Clientes almoçando no salão do restaurante"
                  ratio="680/382"
                  sizes="(min-width: 768px) 540px, 100vw"
                />
              </Reveal>
            </div>
            <div className="mt-10 text-center">
              <Cta context="reserva" variant="light">
                Reservar mesa pelo WhatsApp
              </Cta>
            </div>
          </div>
        </section>

        {/* Eventos */}
        <section id="eventos" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
                Seu aniversário, casamento ou confraternização no Santo Antônio.
              </h2>
              <p className="mt-4 text-lg text-ink/80">
                Salão amplo para festas, com a comida da casa. Fale com a gente
                para combinar data, cardápio e valores.
              </p>
              <Cta context="evento" className="mt-8">
                Pedir orçamento de evento
              </Cta>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              <Reveal>
                <Photo
                  src="/assets/evento_1.webp"
                  alt="Festa de casamento no salão do restaurante"
                  ratio="680/510"
                  sizes="(min-width: 768px) 260px, 50vw"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <Photo
                  src="/assets/evento_2.webp"
                  alt="Pista de dança em evento no salão do restaurante"
                  ratio="680/510"
                  sizes="(min-width: 768px) 260px, 50vw"
                />
              </Reveal>
            </div>
          </div>
        </section>
        <Divider />

        {/* Delivery */}
        <section className="bg-white px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <SectionTitle eyebrow="Delivery" title="Quer comer em casa? A gente leva." />
            </Reveal>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                "Chame no WhatsApp",
                "Escolha os pratos",
                "Receba em casa ou retire no balcão",
              ].map((s, i) => (
                <li key={s}>
                  <Reveal delay={i * 0.1} className="h-full">
                    <div className="h-full rounded-2xl bg-cream p-6 text-center">
                      <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-brand-red font-bold text-white">
                        {i + 1}
                      </span>
                      <p className="mt-3 font-semibold text-ink">{s}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <div className="mt-10 text-center">
              <Cta context="pedido">Fazer pedido agora</Cta>
            </div>
          </div>
        </section>

        {/* Horários e mapa */}
        <section
          id="horarios"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24"
        >
          <Reveal>
            <SectionTitle eyebrow="Visite" title="Horários e onde estamos." />
          </Reveal>
          <div id="onde-estamos" className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="space-y-8">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-bold">
                  <Clock className="size-5 text-brand-red" aria-hidden />
                  Horário de funcionamento
                </h3>
                <dl className="mt-3 divide-y divide-ink/10 rounded-2xl bg-white px-5 shadow-sm">
                  {hoursTable.map((h) => (
                    <div key={h.label} className="flex justify-between py-3">
                      <dt className="font-medium">{h.label}</dt>
                      <dd className="text-ink/80">{h.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-bold">
                  <MapPin className="size-5 text-brand-red" aria-hidden />
                  Endereço
                </h3>
                <address className="mt-3 not-italic text-ink/85">
                  {fullAddress}
                </address>
                <p className="mt-1 text-ink/85">WhatsApp: {site.phoneDisplay}</p>
                <a
                  href={mapsRouteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 items-center rounded-full border-2 border-brand-green px-6 font-semibold text-brand-green-dark hover:bg-brand-green hover:text-white"
                >
                  Abrir rota no Maps
                </a>
              </div>
            </div>
            <iframe
              title="Mapa com a localização do Restaurante Santo Antônio"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full rounded-2xl border-0 shadow-md md:h-full md:min-h-96"
              allowFullScreen
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <SectionTitle title="Perguntas frequentes" />
            </Reveal>
            <div className="mt-10 space-y-3">
              {faq.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl bg-cream px-5 py-4 open:shadow-sm"
                >
                  <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between gap-4">
                      {f.q}
                      <span
                        aria-hidden
                        className="text-2xl text-brand-red transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 text-ink/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-brand-red px-4 py-16 text-center text-white md:py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Bateu a fome? Chame a gente agora.
            </h2>
            <p className="mt-3 text-lg text-white/90">
              Pedido, reserva ou evento: é só mandar uma mensagem.
            </p>
            <Cta context="pedido" variant="light" className="mt-8">
              Pedir pelo WhatsApp
            </Cta>
          </Reveal>
        </section>
      </main>

      <footer className="bg-ink px-4 py-10 text-sm text-white/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Image
            src="/assets/logo.png"
            alt="Restaurante Santo Antônio"
            width={1774}
            height={887}
            sizes="120px"
            className="h-16 w-auto"
          />
          <div className="space-y-1">
            <p>{fullAddress}</p>
            <p>
              Qua a dom: 9h30 às 16h · Seg: 9h30 às 15h · Ter: fechado
            </p>
            <p>WhatsApp: {site.phoneDisplay}</p>
          </div>
          <p>© 2026 {site.name}</p>
        </div>
      </footer>

      {/* Botão fixo mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur md:hidden">
        <Cta context="pedido" className="w-full">
          Pedir pelo WhatsApp
        </Cta>
      </div>
    </>
  );
}
