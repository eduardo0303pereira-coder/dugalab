import { createFileRoute } from "@tanstack/react-router";

import design from "@/assets/design.jpg.asset.json";
import edit from "@/assets/edit.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import { BrandMark } from "@/components/BrandMark";

const title = "Duga Lab — Estúdio de audiovisual e design";
const description =
  "A Duga Lab cria filmes, conteúdo e identidades visuais para marcas que querem ser lembradas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = [
  { href: "#audiovisual", label: "Audiovisual" },
  { href: "#design", label: "Design" },
  { href: "#processo", label: "Processo" },
  { href: "#estudio", label: "Estúdio" },
];

const disciplines = [
  "Filmes de marca",
  "Identidade visual",
  "Conteúdo para redes",
  "Motion design",
  "Fotografia",
  "Direção de arte",
];

const audiovisual = [
  { name: "Filmes institucionais", text: "A história da sua marca contada com ritmo e intenção." },
  { name: "Conteúdo para redes", text: "Vídeos curtos pensados para cada formato e plataforma." },
  { name: "Cobertura de eventos", text: "Registro em vídeo e foto, do bastidor ao palco." },
  { name: "Edição e finalização", text: "Montagem, cor, som e motion em um só lugar." },
];

const designServices = [
  { name: "Identidade visual", text: "Logo, cores e tipografia que formam um sistema coerente." },
  { name: "Design para redes", text: "Peças e modelos para manter a marca reconhecível todo dia." },
  { name: "Materiais impressos", text: "Cartões, embalagens e papelaria com acabamento cuidadoso." },
  { name: "Motion design", text: "Animações de logo, vinhetas e gráficos em movimento." },
];

const steps = [
  { n: "01", name: "Escuta", text: "Entendemos a marca, o público e o que precisa ser dito." },
  { n: "02", name: "Conceito", text: "Roteiro, referências e direção de arte antes de ligar a câmera." },
  { n: "03", name: "Produção", text: "Captação, design e edição feitos pela mesma equipe." },
  { n: "04", name: "Entrega", text: "Arquivos prontos para cada tela, formato e uso." },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-primary">
      <span className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}

function ServiceList({ items }: { items: { name: string; text: string }[] }) {
  return (
    <ul className="mt-8 divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item.name} className="py-5">
          <h3 className="font-display text-xl font-semibold">{item.name}</h3>
          <p className="mt-1 text-muted-foreground">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#topo" aria-label="Duga Lab — início">
            <BrandMark />
          </a>
          <nav aria-label="Seções" className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {sections.map((s) => (
              <a key={s.href} href={s.href} className="transition-colors hover:text-foreground">
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="relative">
          <div className="pointer-events-none absolute inset-0 bg-glow-primary" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end md:gap-14 md:px-8 md:pb-24 md:pt-20">
            <div>
              <SectionLabel>Estúdio de audiovisual e design</SectionLabel>
              <h1 className="mt-6 font-display text-[clamp(2.75rem,9vw,5.75rem)] font-bold leading-[0.95] tracking-tight">
                Imagem que <span className="text-primary">fica</span> na memória.
              </h1>
              <p className="mt-6 max-w-md text-lg text-muted-foreground">
                A Duga Lab cria filmes, conteúdo e identidades visuais para marcas que querem ser
                lembradas.
              </p>
            </div>
            <div className="relative">
              <img
                src={hero.url}
                alt="Equipe da Duga Lab operando uma câmera de cinema em estúdio"
                width={1152}
                height={1440}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-lg bg-shade-image" />
            </div>
          </div>
        </section>

        <section aria-label="O que fazemos" className="border-y border-border bg-card">
          <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-3 px-5 py-6 font-display text-base font-medium text-muted-foreground md:justify-between md:px-8">
            {disciplines.map((d) => (
              <li key={d} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-primary" />
                {d}
              </li>
            ))}
          </ul>
        </section>

        <section id="audiovisual" className="scroll-mt-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-28">
            <img
              src={edit.url}
              alt="Ilha de edição com monitores mostrando a linha do tempo de um filme"
              width={1472}
              height={1104}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
            <div>
              <SectionLabel>Audiovisual</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Do roteiro à última cor.
              </h2>
              <ServiceList items={audiovisual} />
            </div>
          </div>
        </section>

        <section id="design" className="scroll-mt-20 bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-28">
            <div className="md:order-2">
              <img
                src={design.url}
                alt="Materiais de identidade visual sobre uma mesa: cartões, pôster e paleta de cores"
                width={1472}
                height={1104}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            </div>
            <div>
              <SectionLabel>Design</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Marcas com cara própria.
              </h2>
              <ServiceList items={designServices} />
            </div>
          </div>
        </section>

        <section id="processo" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-28">
            <SectionLabel>Processo</SectionLabel>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Um caminho claro, do primeiro papo ao arquivo final.
            </h2>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li key={s.n} className="bg-background p-6 md:p-8">
                  <span className="font-display text-sm font-semibold text-primary">{s.n}</span>
                  <h3 className="mt-6 font-display text-2xl font-semibold">{s.name}</h3>
                  <p className="mt-2 text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="estudio" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-28">
            <SectionLabel>Estúdio</SectionLabel>
            <p className="mt-8 max-w-4xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
              Somos um laboratório criativo onde{" "}
              <span className="text-primary">vídeo e design nascem juntos</span>. Uma equipe
              pequena, próxima de cada projeto, cuidando de cada quadro e de cada detalhe.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <BrandMark className="text-foreground" />
          <p>Audiovisual e design.</p>
          <p>© 2026 Duga Lab</p>
        </div>
      </footer>
    </div>
  );
}
