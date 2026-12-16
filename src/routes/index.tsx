import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import design from "@/assets/design.jpg.asset.json";
import edit from "@/assets/edit.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import audioVisualPhoto from "../../IMG_1096.jpeg";
import designPhoto from "../../IMG_1097.jpeg";
import webDesignPhoto from "../../IMG_1110.jpeg";
import sacolasDuga from "../../Untitled design - 1.png";
import brocheDuga from "../../3035C6B9-F3EA-4FAC-AD52-5582D25DD70A.jpeg";
import { BrandMark } from "@/components/BrandMark";

const title = "Duga Lab";
const description = "Vídeos, design, identidade visual e sites para empresas e pequenos negócios. Sua marca mais profissional e presente no digital.";

// Imagens do arquivo visual exibidas na televisão. Novas peças podem ser adicionadas a esta sequência.
const archiveSlides: (string | null)[] = [null, sacolasDuga, brocheDuga];

function ArchiveTelevision() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slidesReady, setSlidesReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const imageSources = archiveSlides.filter((slide): slide is string => Boolean(slide));

    const preloadAndDecode = async () => {
      await Promise.all(imageSources.map(async (src) => {
        const image = new window.Image();
        image.fetchPriority = "high";
        image.decoding = "sync";
        image.src = src;

        try {
          if (typeof image.decode === "function") {
            await image.decode();
          } else if (!image.complete) {
            await new Promise<void>((resolve) => {
              image.onload = () => resolve();
              image.onerror = () => resolve();
            });
          }
        } catch {
          // Uma arte com falha não deve impedir as demais de serem exibidas.
        }
      }));

      if (!cancelled) setSlidesReady(true);
    };

    void preloadAndDecode();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!slidesReady || archiveSlides.length < 2) return;
    const playback = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % archiveSlides.length);
    }, 4500);
    return () => window.clearInterval(playback);
  }, [slidesReady]);

  return (
    <div className="archive-tv-wrap" aria-label="Televisão retrô exibindo uma sequência de imagens do arquivo visual">
      <span className="archive-floating archive-floating-top">PLAY / REWIND</span>
      <div className="archive-tv">
        <div className="archive-tv-screen">
          {archiveSlides[activeSlide] ? (
            <>
              <img
                key={archiveSlides[activeSlide]}
                className="archive-tv-slide"
                src={archiveSlides[activeSlide] ?? ""}
                alt={`Imagem ${activeSlide + 1} do arquivo visual Duga`}
              />
              <div className="archive-slide-copy">
                <span>{activeSlide === 1 ? "PROJETO 001 / DESIGN DE MARCA" : "PROJETO 002 / MATERIAL DE IDENTIDADE"}</span>
                <strong>{activeSlide === 1 ? "Produtos e identidade visual para sua marca." : "Sua marca presente em cada detalhe."}</strong>
                <small>{activeSlide === 1 ? "DA IDEIA À EXPERIÊNCIA. CADA DETALHE COM PERSONALIDADE." : "BROCHES PERSONALIZADOS · IDENTIDADE QUE SE VÊ E SE USA."}</small>
              </div>
            </>
          ) : (
            <>
              <span className="archive-screen-code">DU / 026&nbsp;&nbsp; • &nbsp;&nbsp;CH 005</span>
              <div className="archive-screen-title"><small>REPORT:</small><strong>THE<br/>NOSTALGIA<br/><em>ARCHIVE</em></strong></div>
              <span className="archive-screen-footer">TRANSMITINDO IDEIAS DESDE AGORA</span>
            </>
          )}
          {archiveSlides.length > 1 && (
            <span className="archive-screen-counter">{String(activeSlide + 1).padStart(2, "0")} / {String(archiveSlides.length).padStart(2, "0")}</span>
          )}
        </div>
        <div className="archive-tv-controls"><i/><i/><i/><b>DUga</b><span>POWER ⏻</span></div>
      </div>
      <span className="archive-floating archive-floating-bottom">● REC&nbsp;&nbsp; 00:26:01</span>
    </div>
  );
}


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Duga Lab" },
      { property: "og:image", content: "https://dugalab.lovable.app/og-share.png?v=6" },
      { property: "og:image:alt", content: "Logo vertical Duga Lab" },
      { property: "og:image:type", content: "image/svg+xml" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:image", content: "https://dugalab.lovable.app/og-dugalab-horizontal.svg?v=1" },
    ],
  }),
  component: Index,
});

const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#servicos", label: "Serviços" },
  { href: "#estudio", label: "O Estúdio" },
  { href: "#arquivo", label: "Arquivo Visual" },
  { href: "#contato", label: "Contato" },
];



const services = [
  {
    number: "01",
    name: "Audiovisual",
    summary: "Vídeos que apresentam sua marca, contam histórias e aproximam seu público.",
    items: ["Reels e vídeos curtos", "Vídeos comerciais", "Cobertura de eventos", "Edição de vídeo e foto"],
    image: audioVisualPhoto,
    alt: "Estação de edição audiovisual",
    anchor: "#portfolio",
  },
  {
    number: "02",
    name: "Design gráfico",
    summary: "Uma identidade visual consistente para sua marca se comunicar com personalidade.",
    items: ["Identidade visual", "Artes para redes sociais", "Peças de campanha", "Materiais digitais"],
    image: designPhoto,
    alt: "Composição visual de design gráfico",
    anchor: "#portfolio",
  },
  {
    number: "03",
    name: "Web design",
    summary: "Sites e páginas pensados para apresentar seu negócio e transformar visitas em oportunidades.",
    items: ["Sites institucionais", "Landing pages", "Páginas comerciais", "Experiência responsiva"],
    image: webDesignPhoto,
    alt: "Composição editorial de web design",
    anchor: "#portfolio",
  },
];

const steps = [
  { number: "01", title: "Briefing", text: "Entendemos sua marca e seus objetivos." },
  { number: "02", title: "Planejamento", text: "Definimos a melhor estratégia e linguagem." },
  { number: "03", title: "Produção", text: "Criamos seus vídeos, artes, fotos ou site." },
  { number: "04", title: "Entrega", text: "Tudo pronto para sua marca entrar em cena." },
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
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 md:px-8">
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
          <div className="hero-layout relative mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_.95fr] md:items-center md:px-8 md:pb-20 md:pt-16">
            <div className="hero-copy relative z-10">
              <Eyebrow>Estúdio criativo · Design · Audiovisual</Eyebrow>
              <h1 className="hero-title mt-7">
                Sua marca fora do automático. <span>Ideias em movimento.</span>
              </h1>
              <p className="hero-description mt-7 max-w-xl">
                Criamos experiências visuais, vídeos e sites que fazem sua marca ser lembrada.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#portfolio" className="button-primary">Ver projetos <ArrowIcon /></a>
                <a href="#servicos" className="hero-secondary-link">Conheça a Duga <span>↗</span></a>
              </div>
              <div className="hero-proofline"><span>IDEIA</span><i /> <span>CRIAÇÃO</span><i /> <span>IMPACTO</span></div>
            </div>
            <div className="hero-art" aria-label="Composição gráfica Duga Lab">
              <div className="hero-art-grid" />
              <span className="hero-art-index">D / 026</span>
              <div className="hero-art-frame">
                <span className="hero-art-cross hero-art-cross-one">+</span>
                <span className="hero-art-cross hero-art-cross-two">+</span>
                <p className="hero-art-overline">IDEIAS QUE GANHAM FORMA</p>
                <strong className="hero-art-words"><span className="hero-art-word">CRIAR</span><em className="hero-art-word hero-art-word-outline">É</em><span className="hero-art-word">MOVER.</span></strong>
                <span className="hero-art-bottom">DUGA LAB <b>®</b> — DESIGN & MOTION</span>
              </div>
              <div className="hero-toolbox">
                <span className="hero-tool-dot" /><span className="hero-tool-dot" /><span className="hero-tool-dot" />
                <b>DESIGN MODE</b><span className="hero-tool-cursor">↖</span>
              </div>
              <span className="hero-art-tag">CONCEITO / 01</span>
            </div>
          </div>
        </section>


        <section id="portfolio" className="portfolio-section scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
            <div className="portfolio-heading">
              <Eyebrow>Portfólio</Eyebrow>
              <h2 className="portfolio-title">Imagem, ideia <span>e expressão.</span></h2>
              <p className="portfolio-intro">Audiovisual e design para marcas que querem ser vistas.</p>
            </div>
            <div className="portfolio-rail-head mt-12"><span>PROJETOS SELECIONADOS</span><span className="portfolio-rail-hint">DESLIZE PARA VER MAIS <b>⟶</b></span></div>
            <div className="portfolio-showcase">
              <article className="portfolio-project">
                <div className="project-preview project-preview-naval">
                  <iframe
                    src="https://navalracing.lovable.app/"
                    title="Prévia do site Naval Racing"
                    loading="lazy"
                    tabIndex={-1}
                    aria-hidden="true"
                    scrolling="no"
                    style={{ pointerEvents: "none" }}
                  />
                </div>
                <div className="project-caption">
                  <span>01 / WEB DESIGN</span>
                  <h3>Naval Racing</h3>
                  <p>Site institucional para oficina especializada em motocicletas. Uma presença digital de personalidade, com linguagem visual esportiva e foco na experiência mobile.</p>
                  <a href="https://navalracing.lovable.app/" target="_blank" rel="noopener noreferrer">Explorar projeto <ArrowIcon /></a>
                </div>
              </article>

              <article className="portfolio-project">
                <div className="project-preview project-preview-mach">
                  <iframe
                    src="https://machtechindustrial.com.br/"
                    title="Prévia do site Mach Tech Industrial"
                    loading="lazy"
                    tabIndex={-1}
                    aria-hidden="true"
                    scrolling="no"
                    style={{ pointerEvents: "none" }}
                  />
                </div>
                <div className="project-caption">
                  <span>02 / SITE INSTITUCIONAL & COMERCIAL</span>
                  <h3>Mach Tech Industrial</h3>
                  <p>Experiência digital para uma indústria de máquinas e soluções para o setor vidreiro, apresentando equipamentos, diferenciais e caminhos para orçamento.</p>
                  <a href="https://machtechindustrial.com.br/" target="_blank" rel="noopener noreferrer">Explorar projeto <ArrowIcon /></a>
                </div>
              </article>

              <article className="portfolio-project">
                <div className="project-preview project-preview-art">
                  <img
                    src="https://raw.githubusercontent.com/eduardo0303pereira-coder/dugalab/main/IMG_1071.jpeg"
                    alt="Arte original do 1º Simpósio de Fisioterapia Esportiva da LAFESP"
                    loading="lazy"
                  />
                </div>
                <div className="project-caption">
                  <span>03 / DESIGN GRÁFICO</span>
                  <h3>Simpósio de Fisioterapia Esportiva</h3>
                  <p>Arte de divulgação para evento acadêmico, com linguagem esportiva, tipografia expressiva e informações organizadas.</p>
                  <a href="https://www.instagram.com/p/Da0V5djDqaP/" target="_blank" rel="noopener noreferrer">Ver publicação <ArrowIcon /></a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="servicos" className="section-block scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="section-heading grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
              <div>
                <Eyebrow>Como podemos ajudar seu negócio</Eyebrow>
                <h2 className="section-title mt-5">O que a Duga faz.</h2>
              </div>
              <p className="section-intro max-w-2xl md:justify-self-end">
                Três frentes criativas para dar forma às ideias e fortalecer a presença da sua marca.
              </p>
            </div>

            <div className="service-grid mt-14">
              {services.map((service) => (
                <article key={service.number} className="service-card">
                  <div className={`service-image-wrap ${service.visual ? "service-visual-wrap" : ""}`}>
                    {service.visual ? (
                      <div className="service-visual" aria-label="Composição gráfica representando projetos de web design">
                        <span className="service-visual-kicker">DUGA LAB / DIGITAL</span>
                        <strong>WEB<br /><span>DESIGN</span></strong>
                        <span className="service-visual-caption">Sites com ideia,<br />forma e função.</span>
                        <span className="service-visual-frame" aria-hidden="true" />
                      </div>
                    ) : (
                      <img
                        src={service.image}
                        alt={service.alt}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        className="service-image"
                      />
                    )}
                    <span className="service-number">{service.number}</span>
                    <a href={service.anchor} className="service-image-link" aria-label={`Ver projetos de ${service.name}`}>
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
              <Eyebrow>O jeito Duga de criar</Eyebrow>
              <h2 className="manifesto-title mt-4">Ideias com identidade. <span>Conteúdo com intenção.</span></h2>
            </div>
            <div className="manifesto-aside">
              <p>Design e audiovisual que traduzem a essência de cada marca.</p>
            </div>
            <div className="manifesto-stamp" aria-hidden="true">DUGA<br />LAB<span>®</span></div>
          </div>
        </section>

        <section id="processo" className="section-block scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="process-heading">
              <Eyebrow>Nosso processo</Eyebrow>
              <h2 className="section-title mt-5 max-w-2xl">Do briefing à entrega. Sem complicação.</h2>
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
              <h2 className="section-title mt-5">Criatividade em cada detalhe.</h2>
            </div>
            <p className="section-intro">Somos um estúdio de design e audiovisual. Criamos imagens, identidades e experiências digitais para marcas.</p>
          </div>
        </section>

        <section id="arquivo" className="archive-section" aria-labelledby="archive-title">
          <div className="archive-inner mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
            <div className="archive-kicker"><span>DUga LAB / ARQUIVO VISUAL</span><span>EDIÇÃO 001 · 2026</span></div>
            <div className="archive-layout">
              <div className="archive-copy">
                <p className="archive-label">SINAL CRIATIVO // 001</p>
                <h2 id="archive-title">O futuro também tem <span>memória.</span></h2>
                <p>Referências, imagens e ideias que atravessam o tempo — e viram novas formas de criar.</p>
                <span className="archive-coordinate">DESIGN · IMAGEM · CULTURA DIGITAL</span>
              </div>
              <ArchiveTelevision />
            </div>
            <div className="archive-footerline"><span>UMA COLEÇÃO DE REFERÊNCIAS EM MOVIMENTO</span><span>FIM DA TRANSMISSÃO? NUNCA. ↗</span></div>
          </div>
        </section>

        <section id="contato" className="contact-section scroll-mt-24">
          <div className="contact-panel mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
            <div className="contact-content">
              <p className="contact-eyebrow">VAMOS CONVERSAR?</p>
              <h2>Conte sua ideia.<br /><span>A gente cria junto.</span></h2>
              <a href="https://www.instagram.com/duga.lab/" target="_blank" rel="noopener noreferrer" className="button-primary">Fale conosco <ArrowIcon /></a>
            </div>
            <div className="contact-mark" aria-hidden="true">D<span>·</span>L</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner mx-auto max-w-7xl px-5 py-8 md:px-8">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#inicio" aria-label="Duga Lab — início"><BrandMark className="text-foreground" /></a>
              <p>Design e audiovisual para marcas que querem ser vistas.</p>
            </div>
            <div className="footer-column">
              <span>EXPLORE</span>
              <a href="#portfolio">Portfólio</a>
              <a href="#servicos">Serviços</a>
              <a href="#estudio">O estúdio</a>
            </div>
            <div className="footer-column footer-contact">
              <span>VAMOS CONVERSAR?</span>
              <a href="#contato">Conte sua ideia <ArrowIcon /></a>
              <a href="https://www.instagram.com/duga.lab/" target="_blank" rel="noopener noreferrer">Instagram @duga.lab ↗</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Duga Lab. Todos os direitos reservados.</p>
            <a href="#inicio">Voltar ao topo ↑</a>
          </div>
        </div>
      </footer>    </div>
  );
}
