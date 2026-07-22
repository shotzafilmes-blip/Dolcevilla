const AIRBNB_URL = "https://www.airbnb.com.br/rooms/1571267540687856147";

const amenities = [
  ["01", "Hidromassagem", "Um banho sem pressa, com a natureza logo ali."],
  ["02", "Acesso ao lago", "Vista aberta e contato direto com a paisagem."],
  ["03", "Café artesanal", "Uma cesta especial entregue para começar bem o dia."],
  ["04", "Cozinha equipada", "Liberdade para preparar algo no seu próprio ritmo."],
  ["05", "Wi-Fi e trabalho", "Conexão e espaço exclusivo quando você precisar."],
  ["06", "Estacionamento", "Vaga gratuita dentro da propriedade."],
];

const scores = [
  ["Limpeza", "5,0"],
  ["Exatidão", "5,0"],
  ["Comunicação", "5,0"],
  ["Check-in", "4,9"],
  ["Localização", "4,9"],
  ["Custo-benefício", "4,9"],
];

const faq = [
  ["Qual é o horário de entrada e saída?", "O check-in acontece entre 15h e 23h. O checkout deve ser feito até 12h."],
  ["O café da manhã está incluso?", "Sim. Ele é entregue em uma cesta especial, com pães artesanais da casa e outros itens preparados para a estadia."],
  ["A cabana é indicada para quantas pessoas?", "A Dolce Villa recebe até 2 hóspedes e foi pensada especialmente para casais."],
  ["Como funciona a reserva?", "Ao tocar em qualquer botão de disponibilidade, você será levado ao anúncio oficial no Airbnb para escolher as datas, conferir o valor e reservar com segurança."],
  ["Quais são as principais comodidades?", "A cabana oferece hidromassagem, acesso ao lago, cozinha, Wi-Fi, espaço de trabalho e estacionamento gratuito, entre outras comodidades."],
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Dolce Villa",
    description: "Cabana romântica à beira do lago em São Roque, com café da manhã artesanal incluso.",
    url: AIRBNB_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Roque",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "71",
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header" aria-label="Navegação principal">
        <a className="brand" href="#top" aria-label="Dolce Villa, início">
          Dolce Villa
        </a>
        <nav className="desktop-nav" aria-label="Seções da página">
          <a href="#experiencia">A experiência</a>
          <a href="#cabana">A cabana</a>
          <a href="#avaliacoes">Avaliações</a>
        </nav>
        <a
          className="header-book"
          href={AIRBNB_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Ver datas disponíveis no Airbnb"
        >
          <span aria-hidden="true">↗</span>
          <span className="header-book-label">Reservar</span>
        </a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="accent-line" aria-hidden="true" />
          <p className="eyebrow">São Roque · São Paulo</p>
          <h1 id="hero-title">O luxo de desacelerar.</h1>
          <p className="hero-description">
            Uma cabana à beira do lago, criada para dois, com café da manhã
            artesanal incluso e tempo de sobra para estar presente.
          </p>
          <a
            className="primary-cta"
            href={AIRBNB_URL}
            target="_blank"
            rel="noreferrer"
          >
            Ver disponibilidade <span aria-hidden="true">↗</span>
          </a>
          <p className="safe-note">Reserva segura e confirmação pelo Airbnb.</p>
        </div>

        <div className="hero-visual">
          <img
            src="/photos/airbnb-1.webp"
            alt="Fachada triangular em madeira da cabana Dolce Villa"
            width="1200"
            height="1600"
            fetchPriority="high"
          />
          <div className="trust-cards" aria-label="Destaques das avaliações">
            <a className="trust-card" href="#avaliacoes">
              <span className="stars" aria-hidden="true">★★★★★</span>
              <strong>5,0</strong>
              <small>71 avaliações</small>
            </a>
            <div className="trust-card">
              <span className="top-mark" aria-hidden="true">⌁</span>
              <strong>Top 5%</strong>
              <small>no Airbnb</small>
            </div>
          </div>
        </div>
      </section>

      <section className="benefit-strip" aria-label="Diferenciais da cabana">
        <div><span>01</span><p>Café artesanal incluso</p></div>
        <div><span>02</span><p>Hidromassagem privativa</p></div>
        <div><span>03</span><p>Vista e acesso ao lago</p></div>
      </section>

      <section className="experience" id="experiencia">
        <div className="experience-image reveal-block">
          <img
            src="/photos/airbnb-10.webp"
            alt="Deck privativo da cabana com vista para o lago"
            width="1200"
            height="1600"
            loading="lazy"
          />
          <span className="image-index">01 / 16</span>
        </div>
        <div className="experience-copy reveal-block">
          <p className="eyebrow">A experiência Dolce Villa</p>
          <h2>Aqui, o tempo corre diferente.</h2>
          <p>
            Entre o silêncio da natureza, o reflexo do lago e o aconchego da
            madeira, cada detalhe convida você a respirar fundo e aproveitar a
            vida no seu próprio ritmo.
          </p>
          <div className="experience-quote">
            <span aria-hidden="true">“</span>
            <p>Privacidade, conforto e pequenas delicadezas para uma estadia inesquecível.</p>
          </div>
        </div>
      </section>

      <section className="cabin-story" id="cabana" aria-labelledby="cabin-title">
        <div className="cabin-story-copy">
          <p className="eyebrow">Seu refúgio particular</p>
          <h2 id="cabin-title">Por dentro, aconchego. Lá fora, o lago.</h2>
          <p>
            A arquitetura A-frame abre a cabana para a paisagem. Madeira,
            iluminação suave e uma hidromassagem convidam a transformar horas
            comuns em memórias a dois.
          </p>
          <dl className="stay-facts">
            <div><dt>Hóspedes</dt><dd>2 pessoas</dd></div>
            <div><dt>Quarto</dt><dd>1 cama queen</dd></div>
            <div><dt>Espaço</dt><dd>Cabana inteira</dd></div>
          </dl>
          <a className="text-link" href={AIRBNB_URL} target="_blank" rel="noreferrer">
            Conferir todas as comodidades <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="cabin-story-photos">
          <figure className="photo-main">
            <img src="/photos/airbnb-2.webp" alt="Interior da cabana visto do mezanino" width="1246" height="1600" loading="lazy" />
          </figure>
          <figure className="photo-float">
            <img src="/photos/airbnb-7.webp" alt="Deck da Dolce Villa com o lago ao fundo" width="1200" height="1600" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="gallery-section" aria-labelledby="gallery-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Um olhar mais de perto</p>
            <h2 id="gallery-title">Cada canto foi pensado para acolher.</h2>
          </div>
          <a className="text-link" href={AIRBNB_URL} target="_blank" rel="noreferrer">
            Ver todas as fotos <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="gallery-grid">
          <figure className="gallery-tall"><img src="/photos/airbnb-9.webp" alt="Fachada da cabana em meio à natureza" width="1200" height="1600" loading="lazy" /></figure>
          <figure><img src="/photos/airbnb-4.webp" alt="Hidromassagem e sala da cabana" width="1200" height="1600" loading="lazy" /></figure>
          <figure><img src="/photos/airbnb-14.webp" alt="Cesta de café da manhã servida no deck" width="1200" height="1600" loading="lazy" /></figure>
          <figure className="gallery-wide"><img src="/photos/airbnb-16.webp" alt="Cadeiras junto ao espaço de fogo externo" width="1200" height="1600" loading="lazy" /></figure>
          <figure><img src="/photos/airbnb-6.webp" alt="Cama queen da cabana Dolce Villa" width="1200" height="1600" loading="lazy" /></figure>
        </div>
      </section>

      <section className="amenities-section" aria-labelledby="amenities-title">
        <div className="amenities-intro">
          <p className="eyebrow">Tudo o que importa</p>
          <h2 id="amenities-title">Conforto para esquecer o relógio.</h2>
          <p>Uma seleção de comodidades para viver bem, sem precisar pensar em mais nada.</p>
        </div>
        <div className="amenities-grid">
          {amenities.map(([number, title, description]) => (
            <article className="amenity-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reviews" id="avaliacoes" aria-labelledby="reviews-title">
        <div className="reviews-top">
          <div>
            <p className="eyebrow">Preferido dos hóspedes</p>
            <h2 id="reviews-title">Uma experiência 5 estrelas.</h2>
          </div>
          <div className="overall-score" aria-label="Nota geral 5 de 5">
            <strong>5,0</strong>
            <span aria-hidden="true">★★★★★</span>
            <p>71 avaliações verificadas no Airbnb</p>
          </div>
        </div>
        <div className="score-grid">
          {scores.map(([label, value]) => (
            <div key={label}><span>{label}</span><strong>{value}</strong></div>
          ))}
        </div>
        <div className="review-highlights">
          <p>O que os hóspedes mais destacam</p>
          <div>
            <span>Hospitalidade · 43</span>
            <span>Café da manhã · 38</span>
            <span>Limpeza · 33</span>
            <span>Conforto · 28</span>
            <span>Vista · 6</span>
          </div>
        </div>
        <a className="light-cta" href={AIRBNB_URL} target="_blank" rel="noreferrer">
          Ler as avaliações no Airbnb <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="host-story" aria-labelledby="host-title">
        <div className="host-monogram" aria-hidden="true">T</div>
        <div>
          <p className="eyebrow">Recebido por Thalita · Superhost</p>
          <h2 id="host-title">Um sonho criado para compartilhar boas memórias.</h2>
          <p>
            Ao lado de Renata, Thalita transformou o desejo de criar um refúgio
            acolhedor em realidade. A essência é a dolce vita: viver com calma,
            apreciar o simples e brindar os pequenos momentos.
          </p>
          <div className="host-facts">
            <span>100% de taxa de resposta</span>
            <span>Responde em até 1 hora</span>
            <span>Superhost</span>
          </div>
        </div>
      </section>

      <section className="location-section" aria-labelledby="location-title">
        <div className="location-photo">
          <img src="/photos/airbnb-16.webp" alt="Área externa da Dolce Villa cercada pela natureza" width="1200" height="1600" loading="lazy" />
        </div>
        <div className="location-copy">
          <p className="eyebrow">São Roque · SP</p>
          <h2 id="location-title">No cantinho mais doce da cidade.</h2>
          <p>
            Uma pausa cercada pela natureza e pela tranquilidade do interior.
            A localização exata é compartilhada após a confirmação da reserva.
          </p>
          <a className="text-link" href={AIRBNB_URL} target="_blank" rel="noreferrer">
            Ver localização no anúncio <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="faq-section" id="duvidas" aria-labelledby="faq-title">
        <div className="faq-intro">
          <p className="eyebrow">Antes de reservar</p>
          <h2 id="faq-title">Tudo o que você precisa saber.</h2>
        </div>
        <div className="faq-list">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">＋</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-booking" id="reservar" aria-labelledby="final-title">
        <img src="/photos/airbnb-9.webp" alt="Cabana Dolce Villa vista de frente" width="1200" height="1600" loading="lazy" />
        <div className="final-booking-overlay" />
        <div className="final-booking-copy">
          <p className="eyebrow">Sua pausa começa aqui</p>
          <h2 id="final-title">A vida pede um fim de semana sem pressa.</h2>
          <p>Escolha suas datas e venha viver a Dolce Villa.</p>
          <a className="final-cta" href={AIRBNB_URL} target="_blank" rel="noreferrer">
            Conferir datas disponíveis <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">Dolce Villa</a>
        <p>Cabana à beira do lago · São Roque, SP</p>
        <a href={AIRBNB_URL} target="_blank" rel="noreferrer">Anúncio oficial no Airbnb ↗</a>
      </footer>

      <div className="mobile-booking-bar" aria-label="Reserva">
        <div><strong>5,0 ★</strong><small>Top 5% no Airbnb</small></div>
        <a href={AIRBNB_URL} target="_blank" rel="noreferrer">Ver datas</a>
      </div>
    </main>
  );
}
