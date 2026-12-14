import { createFileRoute } from "@tanstack/react-router";

import design from "@/assets/design.jpg.asset.json";
import edit from "@/assets/edit.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import { BrandMark } from "@/components/BrandMark";

const title = "Duga Lab";
const description = "Vídeos, design, identidade visual e sites para empresas e pequenos negócios. Sua marca mais profissional e presente no digital.";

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
  { href: "#portfolio", label: "Portfólio" },
  { href: "#servicos", label: "Serviços" },
  { href: "#estudio", label: "O estúdio" },
];



const services = [
  {
    number: "01",
    name: "Vídeos & Conteúdo",
    summary: "Vídeos, Reels e cobertura para sua marca aparecer.",
    items: ["Reels e vídeos", "Vídeos comerciais", "Stories e eventos", "Edição de fotos e vídeos"],
    image: edit.url,
    alt: "Estação de edição audiovisual com monitores e linha do tempo de vídeo",
    anchor: "#audiovisual",
  },
  {
    number: "02",
    name: "Design & Presença Digital",
    summary: "Identidade visual, artes e sites com a cara do seu negócio.",
    items: ["Identidade visual", "Artes para Instagram", "Sites e páginas", "Design e edição de fotos"],
    image: design.url,
    alt: "Composição de materiais gráficos e identidade visual",
    anchor: "#design",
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
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 md:grid-cols-1 md:px-8 md:pb-24 md:pt-20">
            <div className="hero-copy relative z-10">
              <Eyebrow>Marketing · Audiovisual · Design</Eyebrow>
              <h1 className="hero-title mt-7">
                Sua marca fora do automático. <span>Ideias em movimento.</span>
              </h1>
              <p className="hero-description mt-7 max-w-xl">
                Audiovisual e design para transformar ideias em conteúdo que chama atenção e marcas que ficam na memória.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#portfolio" className="button-primary">Ver projetos <ArrowIcon /></a>
              </div>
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
                  <iframe
                    src="https://www.instagram.com/p/Da0V5djDqaP/embed/"
                    title="Prévia da arte do Simpósio de Fisioterapia Esportiva"
                    loading="lazy"
                    tabIndex={-1}
                    aria-hidden="true"
                    scrolling="no"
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
                <h2 className="section-title mt-5">Criatividade que coloca sua marca em cena.</h2>
              </div>
              <p className="section-intro max-w-2xl md:justify-self-end">
                Vídeos, design, identidade visual e sites para sua empresa.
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

      <footer className="site-footer duga-footer">
        <div className="duga-footer-inner mx-auto max-w-7xl px-5 md:px-8">
          <div className="duga-footer-top">
            <div className="duga-footer-links duga-footer-links-left">
              <span>EXPLORE</span>
              <a href="#portfolio">Portfólio</a>
              <a href="#servicos">Serviços</a>
              <a href="#estudio">O estúdio</a>
            </div>
            <div className="duga-footer-center">
              <a className="duga-footer-logo" href="#inicio" aria-label="Duga Lab — início">
                <BrandMark className="text-white" />
              </a>
              <div className="duga-mascot" role="img" aria-label="Mascote azul do Duga Lab">
                <svg viewBox="0 0 220 190" aria-hidden="true">
                  <defs>
                    <radialGradient id="dugaFur" cx="34%" cy="24%" r="78%">
                      <stop offset="0%" stopColor="#ffffff"/>
                      <stop offset="22%" stopColor="#8c91ff"/>
                      <stop offset="58%" stopColor="#2530b9"/>
                      <stop offset="100%" stopColor="#02063f"/>
                    </radialGradient>
                    <radialGradient id="dugaShine" cx="30%" cy="18%" r="65%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity=".9"/>
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
                    </radialGradient>
                    <filter id="dugaShadow" x="-40%" y="-40%" width="180%" height="190%">
                      <feGaussianBlur stdDeviation="7"/>
                    </filter>
                  </defs>
                  <ellipse cx="110" cy="174" rx="66" ry="10" fill="#000020" opacity=".55" filter="url(#dugaShadow)"/>
                  <path d="M110 12 C124 1 134 10 143 17 C157 8 169 18 171 31 C188 30 195 43 188 57 C204 68 199 83 190 92 C202 107 193 121 181 126 C184 144 170 154 155 150 C145 169 130 169 117 159 C102 174 87 165 82 153 C63 159 51 147 56 132 C38 123 40 107 50 96 C36 82 43 67 56 60 C52 42 65 31 81 34 C88 17 100 13 110 12Z" fill="url(#dugaFur)" stroke="#aeb3ff" strokeWidth="2"/>
                  <path d="M70 45 C88 24 117 23 141 39" fill="none" stroke="url(#dugaShine)" strokeWidth="13" strokeLinecap="round"/>
                  <ellipse cx="86" cy="83" rx="21" ry="26" fill="#ffffff"/>
                  <ellipse cx="139" cy="83" rx="21" ry="26" fill="#ffffff"/>
                  <g className="duga-pupils">
                    <ellipse cx="91" cy="88" rx="9" ry="14" fill="#020963"/>
                    <ellipse cx="134" cy="88" rx="9" ry="14" fill="#020963"/>
                    <circle cx="94" cy="82" r="3.5" fill="#ffffff"/>
                    <circle cx="137" cy="82" r="3.5" fill="#ffffff"/>
                  </g>
                  <path d="M96 119 Q111 132 126 118" fill="none" stroke="#02063f" strokeWidth="5" strokeLinecap="round"/>
                  <circle cx="66" cy="111" r="8" fill="#c5c8ff" opacity=".75"/>
                  <circle cx="157" cy="111" r="8" fill="#c5c8ff" opacity=".75"/>
                </svg>
                <span className="duga-mascot-glow"/>
              </div>
              <p>Ideias com identidade.<br/>Conteúdo com intenção.</p>
            </div>
            <div className="duga-footer-links duga-footer-links-right">
              <span>VAMOS CONVERSAR?</span>
              <a href="#contato">Conte sua ideia <ArrowIcon /></a>
              <a href="https://www.instagram.com/duga.lab/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            </div>
          </div>
          <div className="duga-footer-bottom">
            <p>© {new Date().getFullYear()} Duga Lab. Todos os direitos reservados.</p>
            <a href="#inicio">Voltar ao topo ↑</a>
          </div>
        </div>
      </footer>    </div>
  );
}
