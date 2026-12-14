import { createFileRoute } from "@tanstack/react-router";

import design from "@/assets/design.jpg.asset.json";
import edit from "@/assets/edit.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import { BrandMark } from "@/components/BrandMark";

const title = "Duga Lab";
const description = "Estúdio criativo de audiovisual e design. Transformamos ideias em filmes, conteúdos e identidades visuais que aproximam marcas e pessoas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Duga Lab" },
      { property: "og:image", content: "https://dugalab.lovable.app/og-dugalab-horizontal.svg?v=1" },
      { property: "og:image:alt", content: "Logo vertical Duga Lab" },
      { property: "og:image:type", content: "image/svg+xml" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:image", content: "https://dugalab.lovable.app/og-dugalab-horizontal.svg?v=1" },
    ],
  }),
  component: Index,
});

const navigation = [
  { href: "#servicos", label: "O que fazemos" },
  { href: "#processo", label: "Nosso processo" },
  { href: "#estudio", label: "O estúdio" },
];

const capabilities = [
  "Filmes de marca",
  "Identidade visual",
  "Conteúdo digital",
  "Fotografia",
  "Motion design",
  "Direção criativa",
];

const services = [
  {
    number: "01",
    name: "Audiovisual",
    summary: "Histórias que prendem o olhar e fazem sua marca ser lembrada.",
    items: ["Filmes institucionais e comerciais", "Conteúdo para redes sociais", "Fotografia e cobertura", "Edição, cor e finalização"],
    image: edit.url,
    alt: "Estação de edição audiovisual com monitores e linha do tempo de vídeo",
    anchor: "#audiovisual",
  },
  {
    number: "02",
    name: "Design",
    summary: "Uma presença visual consistente, do primeiro contato ao último detalhe.",
    items: ["Identidade visual e branding", "Design para redes sociais", "Materiais impressos", "Motion e peças digitais"],
    image: design.url,
    alt: "Composição de materiais gráficos e identidade visual",
    anchor: "#design",
  },
];

const steps = [
  { number: "01", title: "Imersão", text: "A gente entende seu momento, seus objetivos e a mensagem que precisa chegar." },
  { number: "02", title: "Direção", text: "Organizamos as ideias em um conceito, uma linguagem e um plano claro." },
  { number: "03", title: "Criação", text: "Produzimos com cuidado em cada etapa, do primeiro rascunho à finalização." },
  { number: "04", title: "Entrega", text: "Tudo pronto para ganhar vida nos canais e formatos certos." },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-4">
      <path d="M4.2 10h11.4M10 4.4l5.6 5.6-5.6 5.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Index() {
  return (
    <div className="site-shell min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="site-header sticky top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#inicio" aria-label="Duga Lab — início" className="brand-link">
            <BrandMark />
          </a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <a href="#contato" className="nav-cta">
              Vamos conversar <ArrowIcon />
            </a>
          </nav>
          <a href="#contato" className="nav-cta nav-cta-mobile md:hidden" aria-label="Vamos conversar">
            <ArrowIcon />
          </a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero-section">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 md:grid-cols-[1.02fr_0.98fr] md:items-center md:px-8 md:pb-24 md:pt-20">
            <div className="hero-copy relative z-10">
              <Eyebrow>Estúdio criativo · Audiovisual + Design</Eyebrow>
              <h1 className="hero-title mt-7">
                Ideias ganham forma. <span>Histórias ganham movimento.</span>
              </h1>
              <p className="hero-description mt-7 max-w-xl">
                A Duga Lab conecta estratégia, audiovisual e design para transformar boas ideias em experiências visuais que ficam.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#servicos" className="button-primary">
                  Explore nosso universo <ArrowIcon />
                </a>
                <a href="#processo" className="button-text">
                  Como trabalhamos <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="hero-proof mt-12 flex flex-wrap items-center gap-x-7 gap-y-3">
                <span><i /> Ideia</span>
                <span><i /> Conceito</span>
                <span><i /> Criação</span>
                <span><i /> Impacto</span>
              </div>
            </div>

            <div className="hero-visual relative">
              <div className="hero-image-frame">
                <img
                  src={hero.url}
                  alt="Equipe criativa trabalhando com câmera em uma produção audiovisual"
                  width={1152}
                  height={1440}
                  fetchPriority="high"
                  className="hero-image"
                />
                <div className="hero-image-shade" />
                <div className="hero-image-caption">
                  <span className="caption-dot" />
                  <span>CRIATIVIDADE EM MOVIMENTO</span>
                </div>
              </div>
              <div className="floating-note floating-note-top">
                <span className="note-icon">✳</span>
                <span><strong>Uma ideia.</strong><small>Mil possibilidades.</small></span>
              </div>
              <div className="floating-note floating-note-bottom">
                <span className="note-index">D / L</span>
                <span><strong>Feito para conectar.</strong><small>Do conceito à entrega.</small></span>
                <ArrowIcon />
              </div>
              <div className="visual-ring" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="capability-strip" aria-label="Áreas de atuação">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-7 gap-y-4 px-5 py-6 md:px-8">
            <span className="strip-label">O que move a gente</span>
            <div className="flex flex-1 flex-wrap justify-start gap-x-7 gap-y-3 md:justify-end">
              {capabilities.map((item) => (
                <span key={item} className="capability-item"><i />{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="servicos" className="section-block scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="section-heading grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
              <div>
                <Eyebrow>O que fazemos</Eyebrow>
                <h2 className="section-title mt-5">Criatividade com intenção.</h2>
              </div>
              <p className="section-intro max-w-2xl md:justify-self-end">
                Cada projeto pede um olhar. Reunimos diferentes habilidades em um só fluxo criativo para construir uma comunicação que tenha personalidade e propósito.
              </p>
            </div>

            <div className="service-grid mt-14">
              {services.map((service) => (
                <article key={service.number} className="service-card">
                  <div className="service-image-wrap">
                    <img src={service.image} alt={service.alt} loading="lazy" className="service-image" />
                    <span className="service-number">{service.number}</span>
                    <a href={service.anchor} className="service-image-link" aria-label={`Conheça ${service.name}`}>
                      <ArrowIcon />
                    </a>
                  </div>
                  <div className="service-content">
                    <div>
                      <p className="service-kicker">DUGA LAB / {service.number}</p>
                      <h3>{service.name}</h3>
                      <p className="service-summary">{service.summary}</p>
                    </div>
                    <ul className="service-list">
                      {service.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="manifesto-section">
          <div className="manifesto-grid mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div>
              <Eyebrow>Nosso jeito de criar</Eyebrow>
              <h2 className="manifesto-title mt-6">Não é só sobre <span>como parece.</span><br />É sobre o que faz sentir.</h2>
            </div>
            <div className="manifesto-aside">
              <p>Uma imagem pode apresentar. Uma história pode aproximar. Um bom design pode fazer tudo isso funcionar junto.</p>
              <p>É por isso que pensamos cada projeto por inteiro — com intenção, consistência e atenção ao que realmente importa.</p>
              <a href="#processo" className="button-text">Conheça nosso processo <span aria-hidden="true">↗</span></a>
            </div>
            <div className="manifesto-stamp" aria-hidden="true">DUGA<br />LAB<span>®</span></div>
          </div>
        </section>

        <section id="processo" className="section-block scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="process-heading">
              <Eyebrow>Nosso processo</Eyebrow>
              <h2 className="section-title mt-5 max-w-2xl">Clareza para criar. Liberdade para surpreender.</h2>
            </div>
            <ol className="process-grid mt-14">
              {steps.map((step) => (
                <li key={step.number} className="process-card">
                  <span className="process-number">{step.number}</span>
                  <div className="process-line" />
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="estudio" className="studio-section scroll-mt-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1fr_0.8fr] md:items-end md:px-8 md:py-24">
            <div>
              <Eyebrow>O estúdio</Eyebrow>
              <h2 className="section-title mt-5">Pequeno no formato. Gigante nas possibilidades.</h2>
            </div>
            <p className="section-intro">Somos um laboratório criativo próximo de cada projeto. Aqui, vídeo e design conversam desde o começo para que cada detalhe tenha o mesmo propósito: dar vida a ideias relevantes.</p>
          </div>
        </section>

        <section id="contato" className="contact-section scroll-mt-24">
          <div className="contact-panel mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
            <div className="contact-content">
              <Eyebrow>O próximo projeto começa aqui</Eyebrow>
              <h2>Tem uma ideia?<br /><span>Vamos dar forma a ela.</span></h2>
              <p>Conte o que você está imaginando. A gente gosta de transformar possibilidades em projetos reais.</p>
              <a href="https://www.instagram.com/duga.lab/" target="_blank" rel="noopener noreferrer" className="button-primary">Fale conosco <ArrowIcon /></a>
            </div>
            <div className="contact-mark" aria-hidden="true">D<span>·</span>L</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <BrandMark className="text-foreground" />
          <div className="flex flex-wrap items-center gap-4"><p>Audiovisual, design e ideias em movimento.</p><a href="https://www.instagram.com/duga.lab/" target="_blank" rel="noopener noreferrer" className="nav-link">Instagram @duga.lab ↗</a></div>
          <p>© {new Date().getFullYear()} Duga Lab. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
