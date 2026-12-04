const header = document.querySelector("[data-header]");
const footer = document.querySelector("[data-footer]");

if (header) {
  header.innerHTML = `
    <header class="header">
<a class="logo" href="index.html">
  <img src="assets/images/logo.webp" width="480" height="180" alt="Contum Gestão Contábil" />
</a>
      <nav class="nav" aria-label="Navegação principal">
        <a href="index.html">Home</a>
        <a href="sobre.html">Sobre</a>
        <a href="servicos.html">Serviços</a>
        <a href="contato.html">Contato</a>
        <a href="carreiras.html">Carreiras</a>
        <button class="search-trigger" type="button" aria-label="Abrir busca" aria-haspopup="dialog">⌕</button>
      </nav>
      <div class="language">
       <button data-lang="pt">PT</button> •
       <button data-lang="en">EN</button> •
       <button data-lang="es">ES</button>
      </div>
      <button class="menu" type="button" aria-label="Abrir menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </header>`;

  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div class="global-search" aria-hidden="true">
        <button class="global-search-backdrop" type="button" aria-label="Fechar busca"></button>
        <section class="global-search-panel" role="dialog" aria-modal="true" aria-labelledby="globalSearchTitle">
          <div class="global-search-header">
            <div>
              <span class="eyebrow">Busca</span>
              <h2 id="globalSearchTitle">O que você procura?</h2>
            </div>
            <button class="global-search-close" type="button" aria-label="Fechar busca">×</button>
          </div>

          <label class="global-search-field">
            <span aria-hidden="true">⌕</span>
            <input id="globalSearchInput" type="search" placeholder="Digite uma página, serviço ou assunto..." autocomplete="off" />
          </label>

          <p class="global-search-status" aria-live="polite">Digite para encontrar uma página ou serviço.</p>
          <div class="global-search-results"></div>
        </section>
      </div>
    `,
  );

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  header.querySelectorAll(".nav a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.setAttribute("aria-current", "page");
  });
}

if (footer) {
  footer.innerHTML = `
    <footer class="footer">
      <div class="footer-brand">
<img class="footer-logo"
    src="assets/images/logo.webp" width="480" height="180"
    alt="Contum Gestão Contábil"/>

      <p>Gestão contábil para</br  >
      profissionais liberais e</br  >
      empreendedores que valorizam</br  >
      parceria estratégica.</br  >
      Junto de quem empreende.</p>
      </div>
      <div>
       <b>Serviços</b>
        <a href="servicos.html">Contabilidade Completa</a>
        <a href="servicos.html">BPO Financeiro</a>
        <a href="servicos.html">Perícia Contábil</a>
        <a href="servicos.html">Consultoria Tributária</a>
        <a href="servicos.html">Acessoria Trabalhista</a>
      </div>
      <div>
      <b>Empresa</b>
      <a href="sobre.html">Quem Somos</a><a href="carreiras.html">Portal de Vagas</a><a href="contato.html">Contato</a></div>
      <div><b>Contato</b><a href="https://wa.me/5528999082290">(28) 99908-2290</a><a href="mailto:escritorio@contum.com.br">escritorio@contum.com.br</a><span>Anchieta, ES</span><a href="termos.html">Termos e Condições</a><a href="privacidade.html">Privacidade e Recrutamento</a></div>
      <div class="footer-socials">
        <a href="https://www.instagram.com/contumcontabil/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Contum">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.7 1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
          </svg>
        </a>
      </div>
    </footer>`;
}

const menuButton = document.querySelector(".menu");
const mainNavigation = document.querySelector(".nav");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMobileMenu(open) {
  if (!menuButton || !mainNavigation) return;
  mainNavigation.classList.toggle("open", open);
  menuButton.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", translateValue(open ? "Fechar menu" : "Abrir menu"));
  document.body.classList.toggle("menu-is-open", open);

  if (window.gsap && !prefersReducedMotion.matches && window.innerWidth <= 900) {
    gsap.killTweensOf([mainNavigation, ".nav a", ".search-trigger"]);
    if (open) {
      gsap.fromTo(
        mainNavigation,
        { autoAlpha: 0, y: -14 },
        { autoAlpha: 1, y: 0, duration: 0.32, ease: "power3.out" },
      );
      gsap.fromTo(
        ".nav a, .search-trigger",
        { autoAlpha: 0, x: -12 },
        { autoAlpha: 1, x: 0, duration: 0.28, stagger: 0.045, delay: 0.08, ease: "power2.out" },
      );
    }
  }
}

menuButton?.addEventListener("click", () => {
  setMobileMenu(!mainNavigation?.classList.contains("open"));
});

mainNavigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) setMobileMenu(false);
}, { passive: true });

/* BUSCA GLOBAL DO SITE */

const globalSearchItems = [
  {
    title: "Home",
    description: "Conheça a Contum, seus diferenciais e principais serviços.",
    url: "index.html",
    keywords: "inicio principal contum manifesto pilares depoimentos",
  },
  {
    title: "Sobre a Contum",
    description: "Nossa história, propósito, valores e forma de trabalhar.",
    url: "sobre.html",
    keywords: "sobre historia valores proposito confiança empresa quem somos",
  },
  {
    title: "Contabilidade completa",
    description: "Escrituração, impostos, declarações e relatórios gerenciais.",
    url: "servicos.html",
    keywords: "servicos contador contabilidade impostos declaracoes certidoes relatorios",
  },
  {
    title: "BPO Financeiro",
    description: "Contas a pagar e receber, conciliação e fluxo de caixa.",
    url: "servicos.html",
    keywords: "servicos bpo financeiro contas conciliacao banco caixa inadimplencia",
  },
  {
    title: "Perícia contábil",
    description: "Perícia judicial, extrajudicial e assistência técnica.",
    url: "servicos.html",
    keywords: "servicos pericia judicial extrajudicial laudos avaliacao",
  },
  {
    title: "Consultoria tributária",
    description: "Planejamento, revisão fiscal e recuperação de créditos.",
    url: "servicos.html",
    keywords: "servicos consultoria tributaria planejamento fiscal creditos regime reforma",
  },
  {
    title: "Contato",
    description: "Fale com a Contum por WhatsApp, e-mail ou formulário.",
    url: "contato.html",
    keywords: "contato whatsapp email telefone horario localizacao orçamento proposta",
  },
  {
    title: "Perguntas frequentes",
    description: "Veja respostas rápidas sobre atendimento e contratação.",
    url: "contato.html",
    keywords: "faq perguntas custo preço prazo contador atendimento online",
  },
  {
    title: "Carreiras",
    description: "Conheça a cultura Contum e envie seu currículo.",
    url: "carreiras.html",
    keywords: "carreiras vagas emprego trabalho curriculo cultura",
  },
  {
    title: "Termos e condições",
    description: "Informações legais para utilização do site.",
    url: "termos.html",
    keywords: "termos condicoes legal responsabilidade",
  },
  {
    title: "Política de privacidade",
    description: "Entenda como suas informações são tratadas.",
    url: "privacidade.html",
    keywords: "politica privacidade dados pessoais seguranca",
  },
];

const searchModal = document.querySelector(".global-search");
const searchTrigger = document.querySelector(".search-trigger");
const searchField = document.querySelector("#globalSearchInput");
const searchResults = document.querySelector(".global-search-results");
const searchStatus = document.querySelector(".global-search-status");
let elementBeforeSearch = null;

function normalizeSearchText(value) {
  return value
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function renderGlobalSearch(query = "") {
  if (!searchResults || !searchStatus) return;
  const term = normalizeSearchText(query);

  if (!term) {
    searchResults.innerHTML = "";
    searchStatus.textContent = translateValue("Digite para encontrar uma página ou serviço.");
    return;
  }

  const terms = term.split(/\s+/).filter(Boolean);
  const matches = globalSearchItems.filter((item) => {
    const searchable = normalizeSearchText(
      `${item.title} ${item.description} ${item.keywords} ` +
      `${translateValue(item.title, "en")} ${translateValue(item.description, "en")} ` +
      `${translateValue(item.title, "es")} ${translateValue(item.description, "es")}`,
    );
    return terms.every((word) => searchable.includes(word));
  });

  const resultLabels = {
    pt: ["resultado encontrado", "resultados encontrados", "Nenhum resultado encontrado. Tente outra palavra."],
    en: ["result found", "results found", "No results found. Try another word."],
    es: ["resultado encontrado", "resultados encontrados", "No se encontraron resultados. Prueba otra palabra."],
  };
  const labels = resultLabels[currentLanguage] || resultLabels.pt;
  searchStatus.textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? labels[0] : labels[1]}`
    : labels[2];

  searchResults.innerHTML = matches
    .map(
      (item) => `
        <a class="global-search-result" href="${item.url}">
          <span>
            <strong>${translateValue(item.title)}</strong>
            <small>${translateValue(item.description)}</small>
          </span>
          <span class="global-search-arrow" aria-hidden="true">→</span>
        </a>
      `,
    )
    .join("");
}

function openGlobalSearch() {
  if (!searchModal || !searchField) return;
  elementBeforeSearch = document.activeElement;
  searchModal.classList.add("is-open");
  searchModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("search-is-open");
  setMobileMenu(false);
  if (window.gsap && !prefersReducedMotion.matches) {
    gsap.fromTo(
      ".global-search-panel",
      { autoAlpha: 0, y: -18, scale: 0.985 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: "power3.out" },
    );
  }
  window.setTimeout(() => searchField.focus(), 80);
}

function closeGlobalSearch() {
  if (!searchModal || !searchField) return;
  const finish = () => {
    searchModal.classList.remove("is-open");
    searchModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("search-is-open");
    searchField.value = "";
    renderGlobalSearch();
    elementBeforeSearch?.focus?.();
  };
  if (window.gsap && !prefersReducedMotion.matches) {
    gsap.to(".global-search-panel", {
      autoAlpha: 0,
      y: -12,
      duration: 0.18,
      ease: "power2.in",
      onComplete: finish,
    });
  } else {
    finish();
  }
}

searchTrigger?.addEventListener("click", openGlobalSearch);
searchField?.addEventListener("input", (event) => {
  renderGlobalSearch(event.target.value);
});
document.querySelector(".global-search-close")?.addEventListener("click", closeGlobalSearch);
document.querySelector(".global-search-backdrop")?.addEventListener("click", closeGlobalSearch);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchModal?.classList.contains("is-open")) {
    closeGlobalSearch();
  }
});

// [Português, Inglês, Espanhol]. Para editar uma tradução, altere esta lista.
const phrases = [
  ["Sobre", "About", "Nosotros"],
  ["Serviços", "Services", "Servicios"],
  ["Contato", "Contact", "Contacto"],
  ["Carreiras", "Careers", "Carreras"],
  ["Empresa", "Company", "Empresa"],
  ["Você pode contar.", "You can count on us.", "Puedes contar."],
  ["Com números precisos.", "With accurate numbers.", "Con números precisos."],
  [
    "Com pessoas presentes.",
    "With people who are present.",
    "Con personas presentes.",
  ],
  [
    "Para profissionais liberais e empreendedores que entendem contabilidade como parceria estratégica, não obrigação burocrática.",
    "For professionals and entrepreneurs who see accounting as a strategic partnership, not a bureaucratic burden.",
    "Para profesionales y emprendedores que entienden la contabilidad como una alianza estratégica, no como una obligación burocrática.",
  ],
  ["Quero conhecer a Contum", "Discover Contum", "Conoce Contum"],
  ["Converse com a gente →", "Talk to us →", "Habla con nosotros →"],
  ["Manifesto", "Manifesto", "Manifiesto"],
  [
    "Contum vem do latim",
    "Contum comes from the Latin",
    "Contum viene del latín",
  ],
  ["contar", "to count", "contar"],
  [
    "Mas contar tem dois sentidos. Cada real, cada centavo e cada prazo importa. Quem empreende também precisa ter segurança e saber quem está próximo. Na Contum, contamos seus números com excelência. E você conta conosco, sempre.",
    "Counting has two meanings. Every figure, cent and deadline matters. Entrepreneurs also need certainty and someone close by. At Contum, we count your numbers with excellence. And you can always count on us.",
    "Contar tiene dos sentidos. Cada número, centavo y plazo importa. Quien emprende también necesita seguridad y saber quién está cerca. En Contum contamos tus números con excelencia. Y tú cuentas con nosotros, siempre.",
  ],
  [
    "CLIENTES POR INDICAÇÃO",
    "CLIENTS FROM REFERRALS",
    "CLIENTES POR RECOMENDACIÓN",
  ],
  ["ANOS DE EXPERIÊNCIA", "YEARS OF EXPERIENCE", "AÑOS DE EXPERIENCIA"],
  ["Nosso jeito de trabalhar", "How we work", "Nuestra forma de trabajar"],
  [
    "Três pilares que sustentam cada relação",
    "Three pillars behind every relationship",
    "Tres pilares que sostienen cada relación",
  ],
  [
    "Responsabilidade integral",
    "Full responsibility",
    "Responsabilidad integral",
  ],
  ["Presença constante", "Constant presence", "Presencia constante"],
  ["Ética sem negociação", "Non-negotiable ethics", "Ética sin negociación"],
  [
    "Assumimos cada número, prazo e orientação como nossos.",
    "We take responsibility for every number, deadline and recommendation.",
    "Asumimos cada número, plazo y orientación.",
  ],
  [
    "Acompanhamos cada etapa com comunicação proativa e transparente.",
    "We follow every stage with proactive, transparent communication.",
    "Acompañamos cada etapa con comunicación proactiva y transparente.",
  ],
  [
    "Fazemos o correto para proteger o futuro do seu negócio.",
    "We do what is right to protect your business future.",
    "Hacemos lo correcto para proteger el futuro de tu negocio.",
  ],
  ["Junto de quem", "Alongside those who", "Junto a quien"],
  ["empreende.", "build businesses.", "emprende."],
  ["O que oferecemos", "What we offer", "Lo que ofrecemos"],
  [
    "Serviços pensados para quem quer crescer com segurança",
    "Services for those who want to grow safely",
    "Servicios para quien quiere crecer con seguridad",
  ],
  ["Contabilidade completa", "Complete accounting", "Contabilidad completa"],
  ["BPO Financeiro", "Financial BPO", "BPO Financiero"],
  ["BPO financeiro", "Financial BPO", "BPO financiero"],
  ["Perícia contábil", "Forensic accounting", "Peritaje contable"],
  ["Consultoria tributária", "Tax consulting", "Consultoría tributaria"],
  ["Saiba mais →", "Learn more →", "Saber más →"],
  ["Quem conta conosco", "Who counts on us", "Quienes cuentan con nosotros"],
  ["Conta sobre nós", "What they say", "Cuentan sobre nosotros"],
  ["Cliente Contum", "Contum client", "Cliente Contum"],
  ["Conteúdo", "Insights", "Contenido"],
  ["Últimas do blog", "Latest articles", "Últimos artículos"],
  ["Planejamento tributário", "Tax planning", "Planificación tributaria"],
  ["Dúvidas frequentes", "Frequently asked questions", "Preguntas frecuentes"],
  ["Reforma tributária", "Tax reform", "Reforma tributaria"],
  ["Ler artigo →", "Read article →", "Leer artículo →"],
  [
    "5 formas legais de pagar menos impostos",
    "5 legal ways to pay less tax",
    "5 formas legales de pagar menos impuestos",
  ],
  [
    "Por que pedimos tantos documentos?",
    "Why do we request so many documents?",
    "¿Por qué pedimos tantos documentos?",
  ],
  [
    "O que muda para o Simples Nacional",
    "What changes for Simples Nacional",
    "Qué cambia para el Simples Nacional",
  ],
  ["Fale conosco", "Contact us", "Contáctanos"],
  [
    "Pronto para crescer com quem cuida?",
    "Ready to grow with people who care?",
    "¿Listo para crecer con quien te cuida?",
  ],
  [
    "Compreendemos seu negócio antes de apresentar qualquer proposta.",
    "We understand your business before presenting any proposal.",
    "Entendemos tu negocio antes de presentar una propuesta.",
  ],
  ["Agendar conversa →", "Schedule a conversation →", "Agendar conversación →"],
  [
    "Gestão contábil para profissionais liberais e empreendedores que valorizam parceria estratégica.",
    "Accounting management for professionals and entrepreneurs who value strategic partnership.",
    "Gestión contable para profesionales y emprendedores que valoran una alianza estratégica.",
  ],
  [
    "Junto de quem empreende.",
    "Alongside entrepreneurs.",
    "Junto a quien emprende.",
  ],
  ["Quem somos", "About us", "Quiénes somos"],
  ["Termos e condições", "Terms and conditions", "Términos y condiciones"],
  ["Política de privacidade", "Privacy policy", "Política de privacidad"],
  ["Sobre a Contum", "About Contum", "Sobre Contum"],
  ["Confiança que conta.", "Trust that counts.", "Confianza que cuenta."],
  [
    "Desde 2019, provando que ética, transparência e cuidado são o caminho mais sustentável para o sucesso.",
    "Since 2019, proving that ethics, transparency and care are the most sustainable path to success.",
    "Desde 2019, demostrando que la ética, la transparencia y el cuidado son el camino más sostenible hacia el éxito.",
  ],
  ["Nossa história", "Our story", "Nuestra historia"],
  ["Como tudo começou", "How it all began", "Cómo empezó todo"],
  [
    "A Contum nasceu em 2019, inicialmente como Prime. Nosso fundador trabalhava em escritórios de contabilidade desde a faculdade.",
    "Contum was founded in 2019, initially as Prime. Our founder had worked in accounting firms since college.",
    "Contum nació en 2019, inicialmente como Prime. Nuestro fundador trabajaba en despachos contables desde la universidad.",
  ],
  [
    "Cada cliente novo chegou por indicação de alguém satisfeito. Crescemos priorizando a qualidade de cada relacionamento.",
    "Every new client came through a satisfied referral. We grew by prioritizing the quality of each relationship.",
    "Cada cliente llegó por recomendación de alguien satisfecho. Crecimos priorizando la calidad de cada relación.",
  ],
  [
    "Hoje atendemos empreendedores em Guarapari, Vila Velha e Vitória, transformando obrigação fiscal em inteligência de negócio.",
    "Today we serve entrepreneurs in Guarapari, Vila Velha and Vitória, turning tax obligations into business intelligence.",
    "Hoy atendemos a emprendedores en Guarapari, Vila Velha y Vitória, transformando obligaciones fiscales en inteligencia de negocio.",
  ],
  ["O que nos move", "What drives us", "Lo que nos mueve"],
  [
    "Valores que guiam cada decisão",
    "Values that guide every decision",
    "Valores que guían cada decisión",
  ],
  ["Ética e integridade", "Ethics and integrity", "Ética e integridad"],
  ["Transparência total", "Total transparency", "Transparencia total"],
  ["Atenção ao cliente", "Client care", "Atención al cliente"],
  ["Parceria verdadeira", "True partnership", "Alianza verdadera"],
  ["Excelência técnica", "Technical excellence", "Excelencia técnica"],
  ["Propósito", "Purpose", "Propósito"],
  ["Por que a Contum existe", "Why Contum exists", "Por qué existe Contum"],
  [
    "Estamos presentes a todo momento.",
    "We are present at every moment.",
    "Estamos presentes en todo momento.",
  ],
  ["O que está incluído:", "What is included:", "Qué está incluido:"],
  ["Solicitar orçamento →", "Request a quote →", "Solicitar presupuesto →"],
  [
    "Contabilidade que você consegue entender",
    "Accounting you can understand",
    "Contabilidad que puedes entender",
  ],
  [
    "Artigos diretos, sem complicação, para quem quer resolver problemas.",
    "Direct, uncomplicated articles for people who want to solve problems.",
    "Artículos directos y sin complicaciones para quien quiere resolver problemas.",
  ],
  [
    "Vamos conversar sobre seu negócio",
    "Let’s talk about your business",
    "Hablemos de tu negocio",
  ],
  [
    "Ouvimos antes de propor. Sem compromisso.",
    "We listen before proposing. No obligation.",
    "Escuchamos antes de proponer. Sin compromiso.",
  ],
  ["Localização", "Location", "Ubicación"],
  ["Horário", "Business hours", "Horario"],
  ["Contato direto", "Direct contact", "Contacto directo"],
  [
    "Escolha como prefere conversar",
    "Choose how you prefer to talk",
    "Elige cómo prefieres hablar",
  ],
  ["Abrir WhatsApp →", "Open WhatsApp →", "Abrir WhatsApp →"],
  ["Enviar e-mail →", "Send email →", "Enviar correo →"],
  ["Respostas rápidas", "Quick answers", "Respuestas rápidas"],
  ["Quanto custa?", "How much does it cost?", "¿Cuánto cuesta?"],
  ["Quanto tempo leva?", "How long does it take?", "¿Cuánto tarda?"],
  [
    "Posso trocar de contador?",
    "Can I change accountants?",
    "¿Puedo cambiar de contador?",
  ],
  ["Atendem online?", "Do you offer online service?", "¿Atienden online?"],
  [
    "Trabalhe junto de quem empreende",
    "Work alongside entrepreneurs",
    "Trabaja junto a quien emprende",
  ],
  [
    "Buscamos pessoas responsáveis, presentes e comprometidas.",
    "We seek responsible, present and committed people.",
    "Buscamos personas responsables, presentes y comprometidas.",
  ],
  ["Cultura Contum", "Contum culture", "Cultura Contum"],
  [
    "Excelência com proximidade",
    "Excellence with closeness",
    "Excelencia con cercanía",
  ],
  [
    "Nenhuma vaga disponível no momento",
    "No openings available at the moment",
    "No hay vacantes disponibles",
  ],
  ["Enviar currículo →", "Send résumé →", "Enviar currículum →"],
  ["Informações legais", "Legal information", "Información legal"],
  ["Termos e Condições", "Terms and Conditions", "Términos y Condiciones"],
  ["Política de Privacidade", "Privacy Policy", "Política de Privacidad"],
  ["Sobre este site", "About this site", "Sobre este sitio"],
  ["Responsabilidade", "Responsibility", "Responsabilidad"],
  ["Dados pessoais", "Personal data", "Datos personales"],
  ["Canais externos", "External channels", "Canales externos"],
  ["Busca", "Search", "Buscar"],
  [
    "Encontre o que precisa",
    "Find what you need",
    "Encuentra lo que necesitas",
  ],
  [
    "Pesquise conteúdos da Contum.",
    "Search Contum content.",
    "Busca contenidos de Contum.",
  ],
  ["Digite sua busca...", "Type your search...", "Escribe tu búsqueda..."],
  ["Erro 404", "Error 404", "Error 404"],
  ["Página não encontrada", "Page not found", "Página no encontrada"],
  [
    "O endereço pode ter mudado.",
    "The address may have changed.",
    "La dirección puede haber cambiado.",
  ],
  ["Voltar para a Home →", "Return home →", "Volver al inicio →"],
  [
    "Escrituração, impostos, declarações e relatórios.",
    "Bookkeeping, taxes, filings and reports.",
    "Contabilidad, impuestos, declaraciones e informes.",
  ],
  [
    "Gestão de contas, conciliação bancária e fluxo de caixa.",
    "Account management, bank reconciliation and cash flow.",
    "Gestión de cuentas, conciliación bancaria y flujo de caja.",
  ],
  [
    "Perícia judicial, extrajudicial e laudos especializados.",
    "Judicial and extrajudicial examinations and expert reports.",
    "Peritaje judicial, extrajudicial e informes especializados.",
  ],
  [
    "Planejamento, recuperação de créditos e revisão fiscal.",
    "Planning, tax-credit recovery and tax review.",
    "Planificación, recuperación de créditos y revisión fiscal.",
  ],
  [
    "→ Escrituração contábil mensal",
    "→ Monthly bookkeeping",
    "→ Contabilidad mensual",
  ],
  ["→ Apuração de impostos", "→ Tax calculation", "→ Cálculo de impuestos"],
  [
    "→ Declarações obrigatórias",
    "→ Mandatory filings",
    "→ Declaraciones obligatorias",
  ],
  [
    "→ Certidões negativas",
    "→ Tax clearance certificates",
    "→ Certificados fiscales",
  ],
  ["→ Relatórios gerenciais", "→ Management reports", "→ Informes de gestión"],
  [
    "→ Contas a pagar e receber",
    "→ Accounts payable and receivable",
    "→ Cuentas por pagar y cobrar",
  ],
  [
    "→ Conciliação bancária",
    "→ Bank reconciliation",
    "→ Conciliación bancaria",
  ],
  ["→ Fluxo de caixa", "→ Cash flow", "→ Flujo de caja"],
  [
    "→ Controle de inadimplência",
    "→ Delinquency control",
    "→ Control de morosidad",
  ],
  ["→ Relatórios executivos", "→ Executive reports", "→ Informes ejecutivos"],
  ["→ Perícia judicial", "→ Judicial examination", "→ Peritaje judicial"],
  [
    "→ Perícia extrajudicial",
    "→ Extrajudicial examination",
    "→ Peritaje extrajudicial",
  ],
  ["→ Assistência técnica", "→ Technical assistance", "→ Asistencia técnica"],
  ["→ Laudos especializados", "→ Expert reports", "→ Informes especializados"],
  [
    "→ Avaliação de empresas",
    "→ Business valuation",
    "→ Valoración de empresas",
  ],
  ["→ Planejamento tributário", "→ Tax planning", "→ Planificación tributaria"],
  [
    "→ Recuperação de créditos",
    "→ Tax-credit recovery",
    "→ Recuperación de créditos",
  ],
  ["→ Revisão fiscal", "→ Tax review", "→ Revisión fiscal"],
  ["→ Reforma tributária", "→ Tax reform", "→ Reforma tributaria"],
  [
    "→ Migração de regime",
    "→ Tax-regime migration",
    "→ Cambio de régimen tributario",
  ],
  [
    "Planeje sua tributação de forma estratégica e legal.",
    "Plan your taxes strategically and legally.",
    "Planifica tus impuestos de forma estratégica y legal.",
  ],
  [
    "Cada documento conta uma parte do seu negócio.",
    "Every document tells part of your business story.",
    "Cada documento cuenta una parte de tu negocio.",
  ],
  [
    "Entenda a transição e como se preparar.",
    "Understand the transition and how to prepare.",
    "Entiende la transición y cómo prepararte.",
  ],
  [
    "Controle entradas e saídas.",
    "Control cash inflows and outflows.",
    "Controla entradas y salidas.",
  ],
  [
    "Veja como escolher o regime certo.",
    "See how to choose the right tax regime.",
    "Mira cómo elegir el régimen correcto.",
  ],
  [
    "Entenda como se remunerar melhor.",
    "Learn how to compensate yourself more effectively.",
    "Aprende cómo remunerarte mejor.",
  ],
  [
    "Entenda como planejar sua tributação de forma estratégica e legal.",
    "Learn how to plan your taxes strategically and legally.",
    "Aprende a planificar tus impuestos de forma estratégica y legal.",
  ],
  [
    "Uma gestão contábil estruturada permite decisões mais seguras e evita que pequenas falhas se transformem em custos importantes.",
    "Structured accounting management enables safer decisions and prevents small mistakes from becoming significant costs.",
    "Una gestión contable estructurada permite decisiones más seguras y evita que pequeños errores se conviertan en costes importantes.",
  ],
  [
    "Clareza antes da decisão",
    "Clarity before the decision",
    "Claridad antes de decidir",
  ],
  [
    "Faturamento, atividade, margem, equipe e planos de crescimento precisam ser analisados em conjunto. Toda orientação responsável começa pela compreensão do contexto.",
    "Revenue, activity, margin, team and growth plans must be assessed together. Responsible guidance starts with understanding the context.",
    "Facturación, actividad, margen, equipo y planes de crecimiento deben analizarse en conjunto. Toda orientación responsable comienza por entender el contexto.",
  ],
  [
    "Contabilidade é transformar informação em segurança para empreender.",
    "Accounting turns information into confidence to build a business.",
    "La contabilidad transforma información en seguridad para emprender.",
  ],
  [
    "Como a Contum pode ajudar",
    "How Contum can help",
    "Cómo puede ayudar Contum",
  ],
  [
    "Nossa equipe acompanha cada etapa com proximidade, responsabilidade e comunicação clara.",
    "Our team follows every stage with closeness, responsibility and clear communication.",
    "Nuestro equipo acompaña cada etapa con cercanía, responsabilidad y comunicación clara.",
  ],
  [
    "Segunda a sexta, 8h às 18h",
    "Monday to Friday, 8 a.m. to 6 p.m.",
    "Lunes a viernes, de 8 a 18 h",
  ],
  [
    "O site não coleta dados. Você será direcionado ao canal escolhido.",
    "This site does not collect data. You will be directed to your chosen channel.",
    "El sitio no recopila datos. Serás dirigido al canal elegido.",
  ],
  [
    "A proposta é personalizada.",
    "The proposal is personalized.",
    "La propuesta es personalizada.",
  ],
  [
    "Para abertura, de 5 a 15 dias úteis.",
    "For business registration, 5 to 15 business days.",
    "Para la apertura, de 5 a 15 días hábiles.",
  ],
  [
    "Sim. Cuidamos da transição.",
    "Yes. We handle the transition.",
    "Sí. Cuidamos la transición.",
  ],
  [
    "Sim, por WhatsApp, e-mail e videochamada.",
    "Yes, through WhatsApp, email and video calls.",
    "Sí, por WhatsApp, correo y videollamada.",
  ],
  [
    "Valorizamos ética, clareza, autonomia responsável e vontade de aprender.",
    "We value ethics, clarity, responsible autonomy and a desire to learn.",
    "Valoramos la ética, la claridad, la autonomía responsable y las ganas de aprender.",
  ],
  [
    "Envie seu currículo para oportunidades futuras.",
    "Send your résumé for future opportunities.",
    "Envía tu currículum para futuras oportunidades.",
  ],
  [
    "Última atualização: 27 de agosto de 2026.",
    "Last updated: August 27, 2026.",
    "Última actualización: 27 de agosto de 2026.",
  ],
  [
    "Este site apresenta informações institucionais da Contum Gestão Contábil.",
    "This website presents institutional information about Contum Gestão Contábil.",
    "Este sitio presenta información institucional de Contum Gestión Contable.",
  ],
  [
    "Os conteúdos são informativos e não substituem análise contábil, fiscal ou jurídica específica.",
    "The content is informational and does not replace specific accounting, tax or legal advice.",
    "Los contenidos son informativos y no sustituyen un análisis contable, fiscal o jurídico específico.",
  ],
  [
    "O site não possui cadastro, formulário, newsletter ou coleta direta de dados.",
    "The site has no registration, forms, newsletter or direct data collection.",
    "El sitio no tiene registro, formulario, boletín ni recopilación directa de datos.",
  ],
  [
    "Ao acionar WhatsApp ou e-mail, o tratamento das informações passa a ocorrer no canal escolhido.",
    "When using WhatsApp or email, data processing occurs through the chosen channel.",
    "Al usar WhatsApp o correo, el tratamiento de datos ocurre en el canal elegido.",
  ],
];

/* Traduções complementares da versão final do site. */
phrases.push(
  ["Home", "Home", "Inicio"],
  ["Busca", "Search", "Buscar"],
  ["Abrir busca", "Open search", "Abrir búsqueda"],
  ["Fechar busca", "Close search", "Cerrar búsqueda"],
  ["Abrir menu", "Open menu", "Abrir menú"],
  ["Fechar menu", "Close menu", "Cerrar menú"],
  ["O que você procura?", "What are you looking for?", "¿Qué estás buscando?"],
  ["Digite uma página, serviço ou assunto...", "Type a page, service or topic...", "Escribe una página, servicio o tema..."],
  ["Digite para encontrar uma página ou serviço.", "Type to find a page or service.", "Escribe para encontrar una página o servicio."],
  ["Gestão contábil para", "Accounting management for", "Gestión contable para"],
  ["profissionais liberais e", "professionals and", "profesionales y"],
  ["empreendedores que valorizam", "entrepreneurs who value", "emprendedores que valoran"],
  ["parceria estratégica.", "strategic partnership.", "una alianza estratégica."],
  ["Você pode", "You can", "Puedes"],
  ["contar.", "count on us.", "contar con nosotros."],
  ["Para profissionais liberais e empreendedores que entendem", "For professionals and entrepreneurs who see", "Para profesionales y emprendedores que entienden"],
  ["contabilidade como parceria estratégica, não obrigação burocrática.", "accounting as a strategic partnership, not a bureaucratic burden.", "la contabilidad como una alianza estratégica, no como una obligación burocrática."],
  ["Converse com a gente", "Talk to us", "Habla con nosotros"],
  ["computare:", "computare:", "computare:"],
  ["CLIENTES POR", "CLIENTS FROM", "CLIENTES POR"],
  ["INDICAÇÃO", "REFERRALS", "RECOMENDACIÓN"],
  ["ANOS DE", "YEARS OF", "AÑOS DE"],
  ["EXPERIÊNCIA", "EXPERIENCE", "EXPERIENCIA"],
  ["Mas contar tem dois sentidos:", "Counting has two meanings:", "Contar tiene dos sentidos:"],
  ["Contar números. Cada real, cada centavo, cada prazo.", "Counting numbers. Every figure, every cent, every deadline.", "Contar números. Cada cifra, cada centavo, cada plazo."],
  ["Tudo isso importa.", "All of it matters.", "Todo eso importa."],
  ["Mas acreditamos também em outro sentido.", "But we also believe in another meaning.", "Pero también creemos en otro significado."],
  ["Quem empreende precisa ter segurança.", "Entrepreneurs need confidence.", "Quien emprende necesita seguridad."],
  ["Precisa saber quem está próximo.", "They need to know who is close by.", "Necesita saber quién está cerca."],
  ["Na Contum, contamos seus números com excelência.", "At Contum, we handle your numbers with excellence.", "En Contum, gestionamos tus números con excelencia."],
  ["E você conta conosco, sempre.", "And you can always count on us.", "Y siempre puedes contar con nosotros."],
  ["Falar com a gente", "Talk to us", "Habla con nosotros"],
  ["Ver serviços", "View services", "Ver servicios"],
  ["Três pilares que sustentam", "Three pillars that support", "Tres pilares que sostienen"],
  ["cada relação", "every relationship", "cada relación"],
  ["Não são diferenciais de mercado, são compromissos que assumimos", "These are not market differentiators; they are commitments we make", "No son diferenciales de mercado, sino compromisos que asumimos"],
  ["com cada cliente desde o primeiro dia.", "with every client from day one.", "con cada cliente desde el primer día."],
  ["Responsabilidade", "Full", "Responsabilidad"],
  ["integral", "responsibility", "integral"],
  ["Presença", "Constant", "Presencia"],
  ["constante", "presence", "constante"],
  ["Ética sem", "Non-negotiable", "Ética sin"],
  ["negociação", "ethics", "negociación"],
  ["Assumimos cada número, cada prazo e cada orientação como nossa. Não há transferência de responsabilidade ou justificativas vazias. Essa postura constrói mais confiança do que qualquer promessa comercial.", "We take responsibility for every number, deadline and recommendation. There is no passing the buck or making empty excuses. This approach builds more trust than any commercial promise.", "Asumimos cada número, plazo y orientación como propios. No transferimos responsabilidades ni damos excusas vacías. Esta actitud genera más confianza que cualquier promesa comercial."],
  ["A relação não começa no contrato e termina na guia. Acompanhamos cada etapa com comunicação proativa e transparente. Não somos um número de protocolo, somos parceiros do seu crescimento.", "The relationship does not begin with the contract and end with a tax form. We follow every stage with proactive, transparent communication. We are not a ticket number; we are partners in your growth.", "La relación no comienza con el contrato ni termina con una guía. Acompañamos cada etapa con comunicación proactiva y transparente. No somos un número de protocolo; somos aliados de tu crecimiento."],
  ["Fazemos o correto mesmo quando o ambiente incentiva atalhos. Não orientamos caminhos que colocam seu negócio em risco. Nossa postura ética garante que você durma tranquilo.", "We do what is right even when shortcuts are encouraged. We never recommend paths that put your business at risk. Our ethical approach gives you peace of mind.", "Hacemos lo correcto incluso cuando el entorno incentiva atajos. Nunca recomendamos caminos que pongan tu negocio en riesgo. Nuestra ética te permite dormir tranquilo."],
  ["Serviços pensados para quem", "Services designed for those who", "Servicios pensados para quien"],
  ["quer crescer com segurança", "want to grow with confidence", "quiere crecer con seguridad"],
  ["Escrituração, apuração de impostos, declarações obrigatórias e relatórios gerenciais. Cuidamos de cada detalhe técnico para que você tenha números precisos.", "Bookkeeping, tax calculation, statutory filings and management reports. We handle every technical detail so you have accurate numbers.", "Contabilidad, cálculo de impuestos, declaraciones obligatorias e informes de gestión. Cuidamos cada detalle técnico para que tengas cifras precisas."],
  ["Gestão completa de contas a pagar e receber, conciliação bancária e fluxo de caixa. Você não precisa de um financeiro interno, precisa de quem cuida disso por você.", "Complete management of accounts payable and receivable, bank reconciliation and cash flow. You do not need an in-house finance department; you need someone to handle it for you.", "Gestión completa de cuentas por pagar y cobrar, conciliación bancaria y flujo de caja. No necesitas un departamento financiero interno, sino a alguien que se encargue por ti."],
  ["Saiba mais", "Learn more", "Saber más"],
  ["Ver todos os serviços", "View all services", "Ver todos los servicios"],
  ["Pronto para crescer", "Ready to grow", "¿Listo para crecer"],
  ["com quem cuida?", "with people who care?", "con quien te cuida?"],
  ["Conversa sem compromisso. Compreendemos seu", "A no-obligation conversation. We understand your", "Una conversación sin compromiso. Entendemos tu"],
  ["negócio antes de apresentar qualquer proposta.", "business before presenting any proposal.", "negocio antes de presentar cualquier propuesta."],
  ["Agendar conversa", "Schedule a conversation", "Agendar una conversación"],
  ["Parece que", "It looks like", "Parece que"],
  ["você se perdeu.", "you got lost.", "te has perdido."],
  ["A página que você procura não está aqui. Mas podemos ajudar você a encontrar o caminho.", "The page you are looking for is not here. But we can help you find your way.", "La página que buscas no está aquí. Pero podemos ayudarte a encontrar el camino."],
  ["Voltar para a Home", "Return to Home", "Volver al inicio"],
  ["Faça parte da equipe", "Join our team", "Únete al equipo"],
  ["Envie sua candidatura", "Submit your application", "Envía tu candidatura"],
  ["Preencha seus dados para futuras oportunidades na Contum.", "Complete your details for future opportunities at Contum.", "Completa tus datos para futuras oportunidades en Contum."],
  ["Nome completo", "Full name", "Nombre completo"],
  ["Digite seu nome completo", "Enter your full name", "Escribe tu nombre completo"],
  ["Data de nascimento", "Date of birth", "Fecha de nacimiento"],
  ["Endereço", "Address", "Dirección"],
  ["Rua, número e bairro", "Street, number and district", "Calle, número y barrio"],
  ["Cidade", "City", "Ciudad"],
  ["Sua cidade", "Your city", "Tu ciudad"],
  ["Estado", "State", "Estado"],
  ["Selecione", "Select", "Selecciona"],
  ["Área de interesse", "Area of interest", "Área de interés"],
  ["Tributário", "Tax", "Tributaria"],
  ["Trabalhista/Previdenciário", "Labor/Social Security", "Laboral/Seguridad Social"],
  ["Financeiro", "Finance", "Finanzas"],
  ["Legalização", "Business registration", "Legalización"],
  ["Administrativo", "Administration", "Administración"],
  ["Outro", "Other", "Otro"],
  ["Pretensão salarial", "Salary expectations", "Expectativa salarial"],
  ["Resumo profissional", "Professional summary", "Resumen profesional"],
  ["Conte brevemente sobre sua experiência, formação e objetivos profissionais.", "Briefly describe your experience, education and professional goals.", "Describe brevemente tu experiencia, formación y objetivos profesionales."],
  ["Enviar candidatura", "Submit application", "Enviar candidatura"],
  ["Vamos conversar", "Let’s talk", "Hablemos"],
  ["sobre seu negócio", "about your business", "sobre tu negocio"],
  ["Ouvimos antes de propor.", "We listen before proposing.", "Escuchamos antes de proponer."],
  ["Sem compromisso.", "No obligation.", "Sin compromiso."],
  ["Retorno em 1 dia útil", "Reply within one business day", "Respuesta en 1 día hábil"],
  ["Atendemos Guarapari, Vila Velha e Vitória", "Serving Guarapari, Vila Velha and Vitória", "Atendemos Guarapari, Vila Velha y Vitória"],
  ["Horário de atendimento", "Business hours", "Horario de atención"],
  ["Segunda a sexta", "Monday to Friday", "Lunes a viernes"],
  ["Envie sua mensagem", "Send your message", "Envía tu mensaje"],
  ["Tipo de empresa", "Business type", "Tipo de empresa"],
  ["Sou MEI", "I am a sole micro-entrepreneur", "Soy microemprendedor individual"],
  ["Ainda vou abrir", "I have not opened yet", "Aún no la he creado"],
  ["Conte um pouco sobre o que você precisa", "Tell us briefly what you need", "Cuéntanos brevemente qué necesitas"],
  ["Enviar mensagem", "Send message", "Enviar mensaje"],
  ["Perguntas", "Frequently asked", "Preguntas"],
  ["frequentes", "questions", "frecuentes"],
  ["antes de conversar", "before we talk", "antes de conversar"],
  ["Quanto tempo leva para começar?", "How long does it take to get started?", "¿Cuánto se tarda en empezar?"],
  ["Posso trocar de contador a qualquer momento?", "Can I change accountants at any time?", "¿Puedo cambiar de contador en cualquier momento?"],
  ["Atendem só presencialmente?", "Do you only provide in-person service?", "¿Solo atienden presencialmente?"],
  ["Prefere falar direto", "Would you rather talk directly", "¿Prefieres hablar directamente"],
  ["no WhatsApp?", "on WhatsApp?", "por WhatsApp?"],
  ["Clique no botão e comece a conversa agora mesmo.", "Click the button and start the conversation now.", "Haz clic en el botón y empieza la conversación ahora mismo."],
  ["Abrir WhatsApp", "Open WhatsApp", "Abrir WhatsApp"],
  ["Serviços", "Services", "Servicios"],
  ["pensados para", "designed for those", "pensados para quien"],
  ["quem quer", "who want to", "quiere"],
  ["crescer com", "grow with", "crecer con"],
  ["segurança", "confidence", "seguridad"],
  ["O que fazemos", "What we do", "Lo que hacemos"],
  ["Escrituração contábil mensal", "Monthly bookkeeping", "Contabilidad mensual"],
  ["Apuração de impostos", "Tax calculation", "Cálculo de impuestos"],
  ["Declarações obrigatórias", "Statutory filings", "Declaraciones obligatorias"],
  ["Emissão de certidões negativas", "Tax clearance certificates", "Emisión de certificados fiscales"],
  ["Relatórios gerenciais mensais", "Monthly management reports", "Informes mensuales de gestión"],
  ["Solicitar orçamento", "Request a quote", "Solicitar presupuesto"],
  ["Gestão de contas a pagar e receber", "Accounts payable and receivable management", "Gestión de cuentas por pagar y cobrar"],
  ["Conciliação bancária mensal", "Monthly bank reconciliation", "Conciliación bancaria mensual"],
  ["Fluxo de caixa projetado e realizado", "Forecast and actual cash flow", "Flujo de caja proyectado y real"],
  ["Relatórios executivos mensais", "Monthly executive reports", "Informes ejecutivos mensuales"],
  ["Perícia contábil judicial", "Judicial forensic accounting", "Peritaje contable judicial"],
  ["Assistência técnica em processos", "Technical assistance in legal proceedings", "Asistencia técnica en procesos"],
  ["Laudos técnicos especializados", "Specialized expert reports", "Informes técnicos especializados"],
  ["Avaliação de empresas e quotas", "Business and equity valuation", "Valoración de empresas y participaciones"],
  ["Planejamento tributário anual", "Annual tax planning", "Planificación tributaria anual"],
  ["Recuperação de créditos tributários", "Tax credit recovery", "Recuperación de créditos tributarios"],
  ["Revisão e auditoria fiscal", "Tax review and audit", "Revisión y auditoría fiscal"],
  ["Consultoria em reforma tributária", "Tax reform consulting", "Consultoría sobre reforma tributaria"],
  ["Migração de regime tributário", "Tax regime migration", "Cambio de régimen tributario"],
  ["Qual serviço seu", "Which service does your", "¿Qué servicio necesita tu"],
  ["negócio precisa agora?", "business need right now?", "negocio ahora?"],
  ["Vamos conversar sobre sua necessidade específica e", "Let’s discuss your specific needs and", "Hablemos de tus necesidades específicas y"],
  ["montar uma proposta personalizada.", "prepare a tailored proposal.", "preparemos una propuesta personalizada."],
  ["Cada número conta,", "Every number counts,", "Cada número cuenta,"],
  ["você conta mais ainda.", "you matter even more.", "tú importas aún más."],
  ["Confiança", "Trust", "Confianza"],
  ["que conta.", "that counts.", "que cuenta."],
  ["Desde 2019, provando que ética,", "Since 2019, proving that ethics,", "Desde 2019, demostrando que la ética,"],
  ["transparência e cuidado são", "transparency and care are", "la transparencia y el cuidado son"],
  ["o caminho mais sustentável", "the most sustainable path", "el camino más sostenible"],
  ["para o sucesso.", "to success.", "hacia el éxito."],
  ["Números que", "Numbers that", "Números que"],
  ["fazem sentido.", "make sense.", "tienen sentido."],
  ["Contamos certo,", "We get the numbers right,", "Contamos bien,"],
  ["você conta sempre.", "you can always count on us.", "siempre puedes contar con nosotros."],
  ["Parcerias estratégicas tornam", "Strategic partnerships make", "Las alianzas estratégicas hacen que"],
  ["os negócios mais rentáveis.", "businesses more profitable.", "los negocios sean más rentables."],
  ["Agende uma conversa sem compromisso", "Schedule a no-obligation conversation", "Agenda una conversación sin compromiso"],
  ["e conheça nossa forma de trabalhar.", "and discover how we work.", "y descubre nuestra forma de trabajar."],
  ["Agendar conversa", "Schedule a conversation", "Agendar una conversación"],
  ["Política de Privacidade", "Privacy Policy", "Política de Privacidad"],
  ["Última atualização: 27 de agosto de 2026.", "Last updated: August 27, 2026.", "Última actualización: 27 de agosto de 2026."],
);

phrases.push(
  ["Contum Gestão Contábil", "Contum Accounting", "Contum Gestión Contable"],
  ["404 | Contum", "404 | Contum", "404 | Contum"],
  ["Carreiras | Contum", "Careers | Contum", "Empleo | Contum"],
  ["Contato | Contum", "Contact | Contum", "Contacto | Contum"],
  ["Privacidade | Contum", "Privacy | Contum", "Privacidad | Contum"],
  ["Serviços | Contum", "Services | Contum", "Servicios | Contum"],
  ["Sobre | Contum Gestão Contábil", "About | Contum Accounting", "Nosotros | Contum Gestión Contable"],
  ["Conheça a Contum, seus diferenciais e principais serviços.", "Discover Contum, what sets us apart and our main services.", "Conoce Contum, nuestros diferenciales y principales servicios."],
  ["Nossa história, propósito, valores e forma de trabalhar.", "Our history, purpose, values and way of working.", "Nuestra historia, propósito, valores y forma de trabajar."],
  ["Escrituração, impostos, declarações e relatórios gerenciais.", "Bookkeeping, taxes, filings and management reports.", "Contabilidad, impuestos, declaraciones e informes de gestión."],
  ["Contas a pagar e receber, conciliação e fluxo de caixa.", "Accounts payable and receivable, reconciliation and cash flow.", "Cuentas por pagar y cobrar, conciliación y flujo de caja."],
  ["Perícia judicial, extrajudicial e assistência técnica.", "Judicial and extrajudicial forensic accounting and technical assistance.", "Peritaje judicial y extrajudicial y asistencia técnica."],
  ["Planejamento, revisão fiscal e recuperação de créditos.", "Tax planning, review and credit recovery.", "Planificación, revisión fiscal y recuperación de créditos."],
  ["Fale com a Contum por WhatsApp, e-mail ou formulário.", "Contact Contum by WhatsApp, email or form.", "Habla con Contum por WhatsApp, correo o formulario."],
  ["Veja respostas rápidas sobre atendimento e contratação.", "See quick answers about service and hiring.", "Consulta respuestas rápidas sobre atención y contratación."],
  ["Conheça a cultura Contum e envie seu currículo.", "Discover Contum’s culture and submit your résumé.", "Conoce la cultura Contum y envía tu currículum."],
  ["Informações legais para utilização do site.", "Legal information for using the website.", "Información legal para utilizar el sitio."],
  ["Entenda como suas informações são tratadas.", "Learn how your information is handled.", "Conoce cómo tratamos tu información."],
  ["A Contum nasceu em 2019, e nosso primeiro nome foi Prime. Mas nossa história começa um pouco antes. Nosso fundador trabalhava em escritórios de contabilidade desde o segundo período da faculdade, sempre com o sonho de ter seu próprio negócio.", "Contum was founded in 2019, initially under the name Prime. But our story began a little earlier. Our founder had worked at accounting firms since his second semester at university, always dreaming of building his own business.", "Contum nació en 2019, inicialmente con el nombre Prime. Pero nuestra historia comenzó un poco antes. Nuestro fundador trabajaba en despachos contables desde el segundo semestre de la universidad, siempre con el sueño de crear su propio negocio."],
  ["Em 2017, surgiu a oportunidade de prestar serviços como contador interno para uma rede de postos de combustíveis, o que demandou a abertura de um CNPJ. Foi o primeiro passo. De lá para cá, cada cliente novo veio por indicação de alguém satisfeito.", "In 2017, an opportunity arose to provide in-house accounting services for a network of petrol stations, which required opening a company. That was the first step. Since then, every new client has come through a recommendation from someone satisfied with our work.", "En 2017 surgió la oportunidad de prestar servicios como contador interno para una red de gasolineras, lo que exigió abrir una empresa. Ese fue el primer paso. Desde entonces, cada nuevo cliente ha llegado por recomendación de alguien satisfecho."],
  ["Crescemos quase que exclusivamente por indicação. Isso diz tudo sobre o que priorizamos: não quantidade de clientes, mas qualidade de relacionamento com cada um deles.", "We have grown almost exclusively through referrals. That says everything about our priorities: not the number of clients, but the quality of each relationship.", "Hemos crecido casi exclusivamente por recomendaciones. Eso lo dice todo sobre nuestras prioridades: no la cantidad de clientes, sino la calidad de cada relación."],
  ["Hoje, a Contum atende empreendedores de Guarapari, Vila Velha e Vitória com uma equipe sólida, processos organizados e uma visão clara: transformar obrigação fiscal em inteligência de negócio.", "Today, Contum serves entrepreneurs in Guarapari, Vila Velha and Vitória with a solid team, organized processes and a clear vision: turning tax obligations into business intelligence.", "Hoy, Contum atiende a emprendedores de Guarapari, Vila Velha y Vitória con un equipo sólido, procesos organizados y una visión clara: transformar las obligaciones fiscales en inteligencia de negocio."],
  ["Conheça nossos serviços", "Discover our services", "Conoce nuestros servicios"],
  ["Valores", "Values", "Valores"],
  ["que guiam", "that guide", "que guían"],
  ["cada", "every", "cada"],
  ["decisão", "decision", "decisión"],
  ["Cada orientação, cada prazo", "Every recommendation and deadline", "Cada orientación y cada plazo"],
  ["e cada decisão é assumida", "and every decision are fully", "y cada decisión son asumidos"],
  ["integralmente pela Contum.", "owned by Contum.", "íntegramente por Contum."],
  ["Fazer tudo dentro da lei, mesmo quando", "We do everything within the law, even when", "Hacemos todo dentro de la ley, incluso cuando"],
  ["há brechas para irregularidades. Esse", "loopholes may allow irregular practices. This", "existen vacíos para irregularidades. Este"],
  ["princípio atrai os clientes certos e afasta os que buscariam atalhos que", "principle attracts the right clients and keeps away those seeking shortcuts that", "principio atrae a los clientes adecuados y aleja a quienes buscan atajos que"],
  ["comprometem o futuro do negócio.", "could compromise the future of their business.", "comprometen el futuro del negocio."],
  ["Comunicação clara e honesta sobre", "Clear, honest communication about", "Comunicación clara y honesta sobre"],
  ["números, prazos e orientações. Sem", "numbers, deadlines and guidance. No", "cifras, plazos y orientaciones. Sin"],
  ["esconder complexidade atrás de juridiquês. Você entende exatamente o que está", "hiding complexity behind jargon. You understand exactly what is", "ocultar la complejidad tras tecnicismos. Entiendes exactamente qué está"],
  ["acontecendo com sua empresa.", "happening with your company.", "ocurriendo con tu empresa."],
  ["Proximidade, disponibilidade e", "Closeness, availability and", "Cercanía, disponibilidad y"],
  ["prestatividade. A relação não", "helpfulness. The relationship does not", "disposición. La relación no"],
  ["começa no contrato e termina", "start with the contract or end", "comienza con el contrato ni termina"],
  ["na guia. É contínua, próxima e", "with a tax form. It is continuous, close and", "con una guía. Es continua, cercana y"],
  ["evolui junto com o negócio.", "evolves alongside the business.", "evoluciona junto con el negocio."],
  ["Trabalho em equipe com apoio mútuo. Não", "Teamwork with mutual support. We are not", "Trabajo en equipo con apoyo mutuo. No"],
  ["somos apenas um fornecedor de serviço,", "merely a service provider;", "somos solo un proveedor de servicios;"],
  ["somos parceiros do seu crescimento. Seu", "we are partners in your growth. Your", "somos aliados de tu crecimiento. Tu"],
  ["sucesso é nosso sucesso.", "success is our success.", "éxito es nuestro éxito."],
  ["Fazer da melhor maneira possível como", "Doing our best is how we", "Hacerlo de la mejor manera posible es nuestra forma de"],
  ["forma de honrar o trabalho. Independentemente", "honor our work. Regardless", "honrar el trabajo. Independientemente"],
  ["do tamanho do cliente ou do volume do", "of the client’s size or the month’s", "del tamaño del cliente o del volumen del"],
  ["mês, a qualidade é inegociável.", "workload, quality is non-negotiable.", "mes, la calidad no es negociable."],
  ["Visão de futuro, coragem de construir.", "Vision for the future and the courage to build.", "Visión de futuro y valentía para construir."],
  ["Entendemos a jornada empreendedora", "We understand the entrepreneurial journey", "Entendemos el camino emprendedor"],
  ["porque vivemos ela. Essa experiência nos", "because we live it ourselves. This experience lets us", "porque también lo vivimos. Esta experiencia nos"],
  ["permite antecipar desafios, identificar", "anticipate challenges and identify", "permite anticipar desafíos, identificar"],
  ["oportunidades e apoiar você com a visão", "opportunities, supporting you with the perspective", "oportunidades y apoyarte con la perspectiva"],
  ["de quem já esteve no seu lugar.", "of someone who has been in your shoes.", "de quien ya ha estado en tu lugar."],
  ["Em um mundo onde atalhos são incentivados e a ética é negociável, existimos para provar que a excelência, a transparência e o cuidado com as pessoas não são apenas palavras, mas o caminho mais sustentável para o sucesso.", "In a world where shortcuts are encouraged and ethics can seem negotiable, we exist to prove that excellence, transparency and care for people are not just words, but the most sustainable path to success.", "En un mundo donde se incentivan los atajos y la ética parece negociable, existimos para demostrar que la excelencia, la transparencia y el cuidado de las personas no son solo palabras, sino el camino más sostenible hacia el éxito."],
  ["Transformamos complexidade tributária em clareza. Burocracia em tranquilidade. Obrigações em oportunidades de crescimento.", "We turn tax complexity into clarity, bureaucracy into peace of mind and obligations into opportunities for growth.", "Transformamos la complejidad tributaria en claridad, la burocracia en tranquilidad y las obligaciones en oportunidades de crecimiento."],
  ["Não apenas fazemos contabilidade, cultivamos relações de confiança que impactam positivamente a vida de empreendedores e suas famílias.", "We do more than accounting: we cultivate trusted relationships that positively impact entrepreneurs and their families.", "No solo hacemos contabilidad: cultivamos relaciones de confianza que generan un impacto positivo en la vida de los emprendedores y sus familias."],
  ["Acreditamos no poder das empresas para gerar prosperidade e impacto positivo. É isso que nos move a criar soluções cada vez mais eficientes e transformadoras.", "We believe in the power of businesses to create prosperity and positive impact. That is what drives us to create increasingly efficient and transformative solutions.", "Creemos en el poder de las empresas para generar prosperidad e impacto positivo. Eso nos impulsa a crear soluciones cada vez más eficientes y transformadoras."],
  ["Anos ajudando", "Years helping", "Años ayudando a"],
  ["empreendedores a", "entrepreneurs", "emprendedores a"],
  ["crescer com segurança", "grow with confidence", "crecer con seguridad"],
  ["no Espírito Santo", "in Espírito Santo", "en Espírito Santo"],
  ["Crescimento por", "Growth through", "Crecimiento por"],
  ["indicação direta de", "direct referrals from", "recomendación directa de"],
  ["clientes satisfeitos", "satisfied clients", "clientes satisfechos"],
  ["Tempo médio", "Average", "Tiempo medio"],
  ["de resposta", "response time", "de respuesta"],
  ["para dúvidas e", "for questions and", "para dudas y"],
  ["solicitações", "requests", "solicitudes"],
  ["Depende do tamanho e complexidade da sua empresa. Pequenos negócios Simples Nacional geralmente pagam entre R$ 300 e R$ 800/mês. Fazemos proposta personalizada após entender sua necessidade.", "It depends on the size and complexity of your company. Small businesses under Simples Nacional generally pay between R$300 and R$800 per month. We prepare a tailored proposal after understanding your needs.", "Depende del tamaño y la complejidad de tu empresa. Los pequeños negocios del régimen Simples Nacional suelen pagar entre R$300 y R$800 al mes. Preparamos una propuesta personalizada después de entender tus necesidades."],
  ["Se você já tem empresa aberta, começamos no mês seguinte. Se vai abrir, leva de 5 a 15 dias úteis dependendo da prefeitura.", "If your company is already registered, we begin the following month. If you are opening one, the process takes 5 to 15 business days depending on the municipality.", "Si tu empresa ya está registrada, comenzamos el mes siguiente. Si vas a abrirla, el proceso tarda de 5 a 15 días hábiles según el municipio."],
  ["Sim, não trabalhamos com contrato de fidelidade. Se não estiver satisfeito, pode sair quando quiser. Mas trabalhamos para que você não queira.", "Yes. We do not use lock-in contracts. If you are not satisfied, you may leave at any time. But we work so that you will not want to.", "Sí. No trabajamos con contratos de permanencia. Si no estás satisfecho, puedes irte cuando quieras. Pero trabajamos para que no quieras hacerlo."],
  ["90% dos nossos clientes a gente nunca viu pessoalmente. Tudo funciona por WhatsApp, e-mail e videochamada. Mas se preferir reunião presencial, agendamos sem problema.", "We have never met 90% of our clients in person. Everything works through WhatsApp, email and video calls. If you prefer an in-person meeting, we will gladly schedule one.", "Nunca hemos visto personalmente al 90% de nuestros clientes. Todo funciona por WhatsApp, correo y videollamada. Si prefieres una reunión presencial, la agendamos sin problema."],
);

phrases.push(
  ["Escrituração, apuração de impostos, declarações obrigatórias e relatórios gerenciais. Cuidamos de cada detalhe técnico para que você tenha números precisos e decisões mais seguras.", "Bookkeeping, tax calculation, statutory filings and management reports. We handle every technical detail so you have accurate numbers and make safer decisions.", "Contabilidad, cálculo de impuestos, declaraciones obligatorias e informes de gestión. Cuidamos cada detalle técnico para que tengas cifras precisas y tomes decisiones más seguras."],
  ["Gestão completa de contas a pagar e receber, conciliação bancária, fluxo de caixa e relatórios personalizados. Você não precisa de um financeiro interno, precisa de quem cuida disso por você.", "Complete management of accounts payable and receivable, bank reconciliation, cash flow and tailored reports. You do not need an in-house finance department; you need someone to handle it for you.", "Gestión completa de cuentas por pagar y cobrar, conciliación bancaria, flujo de caja e informes personalizados. No necesitas un departamento financiero interno, sino a alguien que se encargue por ti."],
  ["Perícia judicial e extrajudicial, assistência técnica e laudos especializados. Quando a justiça precisa de números precisos, estamos prontos para representar seus interesses.", "Judicial and extrajudicial forensic accounting, technical assistance and specialized reports. When legal proceedings require accurate numbers, we are ready to represent your interests.", "Peritaje judicial y extrajudicial, asistencia técnica e informes especializados. Cuando la justicia necesita cifras precisas, estamos preparados para representar tus intereses."],
  ["Planejamento, recuperação de créditos e revisão fiscal para que sua empresa cresça com segurança e eficiência tributária.", "Planning, tax credit recovery and fiscal review so your company can grow with confidence and tax efficiency.", "Planificación, recuperación de créditos y revisión fiscal para que tu empresa crezca con seguridad y eficiencia tributaria."],
  ["Termos e Condições | Contum", "Terms and Conditions | Contum", "Términos y Condiciones | Contum"],
  ["Última atualização: 16 de setembro de 2026.", "Last updated: September 16, 2026.", "Última actualización: 16 de septiembre de 2026."],
  ["Este site apresenta informações institucionais sobre a Contum Gestão Contábil e os serviços oferecidos pela empresa.", "This website presents institutional information about Contum Accounting and the services offered by the company.", "Este sitio presenta información institucional sobre Contum Gestión Contable y los servicios ofrecidos por la empresa."],
  ["Conteúdo informativo", "Informational content", "Contenido informativo"],
  ["Os conteúdos são informativos e não substituem uma análise contábil, fiscal ou jurídica específica para cada negócio.", "The content is informational and does not replace a specific accounting, tax or legal assessment for each business.", "Los contenidos son informativos y no sustituyen un análisis contable, fiscal o jurídico específico para cada negocio."],
  ["Ao acessar WhatsApp, Instagram ou e-mail, você passa a utilizar serviços de terceiros sujeitos às próprias condições e políticas.", "When accessing WhatsApp, Instagram or email, you use third-party services subject to their own terms and policies.", "Al acceder a WhatsApp, Instagram o correo electrónico, utilizas servicios de terceros sujetos a sus propias condiciones y políticas."],
  ["Em caso de dúvidas, escreva para", "If you have any questions, write to", "Si tienes alguna pregunta, escribe a"],
  ["Profissionais em reunião", "Professionals in a meeting", "Profesionales en una reunión"],
  ["Equipe da Contum", "Contum team", "Equipo de Contum"],
  ["Equipe da Contum trabalhando em conjunto", "Contum team working together", "Equipo de Contum trabajando en conjunto"],
  ["Empreendedores conversando em uma reunião", "Entrepreneurs talking in a meeting", "Emprendedores conversando en una reunión"],
  ["Atendimento próximo da Contum", "Contum’s close, personal service", "Atención cercana de Contum"],
  ["Navegação principal", "Main navigation", "Navegación principal"],
  ["Instagram da Contum", "Contum on Instagram", "Contum en Instagram"],
  ["Contabilidade", "Accounting", "Contabilidad"],
  ["Fale com a gente", "Talk to us", "Habla con nosotros"],
  ["Reunião de consultoria", "Consulting meeting", "Reunión de consultoría"],
  ["Equipe em reunião", "Team meeting", "Equipo en reunión"],
  ["Consultoria contábil", "Accounting consulting", "Consultoría contable"],
  ["Relatórios de contabilidade", "Accounting reports", "Informes contables"],
  ["Gestão financeira e conciliação bancária", "Financial management and bank reconciliation", "Gestión financiera y conciliación bancaria"],
  ["Análise técnica de documentos contábeis", "Technical analysis of accounting documents", "Análisis técnico de documentos contables"],
  ["Planejamento e consultoria tributária", "Tax planning and consulting", "Planificación y consultoría tributaria"],
  ["Análise de números e indicadores", "Analysis of figures and indicators", "Análisis de cifras e indicadores"],
  ["Consultoria contábil da Contum", "Contum accounting consulting", "Consultoría contable de Contum"],
  ["Reunião de planejamento contábil", "Accounting planning meeting", "Reunión de planificación contable"],
  ["Empreendedorismo", "Entrepreneurship", "Emprendimiento"],
  ["“Trabalho com o Saimon e sua equipe da Contum Contabilidade há alguns anos e tenho uma experiência muito positiva com a empresa. Sempre fui muito bem atendida, com profissionais atenciosos, responsáveis e disponíveis para esclarecer minhas dúvidas. Gosto muito da parceria e da tranquilidade de poder contar com uma equipe de confiança para cuidar da contabilidade do meu consultório. Recomendo o trabalho deles com muita satisfação!.”", "“I have worked with Saimon and the Contum Accounting team for several years and have had a very positive experience. I have always received excellent service from attentive, responsible professionals who are available to answer my questions. I greatly value the partnership and the peace of mind of having a trusted team take care of my practice’s accounting. I am very happy to recommend their work.”", "“Trabajo con Saimon y el equipo de Contum Contabilidad desde hace varios años y mi experiencia ha sido muy positiva. Siempre he recibido una excelente atención de profesionales atentos, responsables y disponibles para resolver mis dudas. Valoro mucho esta alianza y la tranquilidad de contar con un equipo de confianza para cuidar la contabilidad de mi consultorio. Recomiendo su trabajo con total satisfacción.”"],
  ["“A livraria é um negócio muito específico e é necessário ter uma atenção sobre quais impostos pertencem à categoria. A Contum soube me orientar e está sempre atenta às mudanças que ocorrem na legislação, mesmo a livraria tendo muitas particularidades como atividade varejista. Fico muito segura por ter a Contum e sua equipe com a Lúcia Livraria.”", "“A bookshop is a very specific type of business, and it is essential to understand which taxes apply to the category. Contum has guided me well and always stays attentive to changes in legislation, despite the many particularities of book retail. I feel very secure having Contum and its team alongside Lúcia Livraria.”", "“Una librería es un negocio muy específico y es fundamental comprender qué impuestos corresponden a la categoría. Contum supo orientarme y siempre está atenta a los cambios en la legislación, a pesar de las muchas particularidades del comercio minorista de libros. Me siento muy segura contando con Contum y su equipo junto a Lúcia Livraria.”"],
  ["“A diferença era R$ 100. Falei: gente, eu pago R$ 100 a mais para ter paz, sem problema nenhum.”", "“The difference was R$100. I said: I will gladly pay R$100 more for peace of mind.”", "“La diferencia era de R$100. Dije: pago R$100 más por tener tranquilidad, sin ningún problema.”"],
  ["Empreendedor Simples Nacional", "Simples Nacional entrepreneur", "Emprendedor del Simples Nacional"],
);

phrases.push(
  ["Portal de vagas", "Careers portal", "Portal de empleo"],
  ["Privacidade e recrutamento", "Privacy and recruitment", "Privacidad y selección"],
  ["Formação e Cursos Complementares", "Education and Additional Courses", "Formación y Cursos Complementarios"],
  ["Nível de escolaridade", "Education level", "Nivel educativo"],
  ["Fundamental incompleto", "Incomplete primary education", "Educación primaria incompleta"],
  ["Fundamental completo", "Completed primary education", "Educación primaria completa"],
  ["Médio incompleto", "Incomplete secondary education", "Educación secundaria incompleta"],
  ["Médio completo", "Completed secondary education", "Educación secundaria completa"],
  ["Superior incompleto", "Incomplete higher education", "Educación superior incompleta"],
  ["Superior completo", "Completed higher education", "Educación superior completa"],
  ["Pós-graduação/Especialização", "Postgraduate/Specialization", "Posgrado/Especialización"],
  ["Mestrado", "Master’s degree", "Maestría"],
  ["Doutorado", "Doctorate", "Doctorado"],
  ["Formação principal", "Main education", "Formación principal"],
  ["Nome do curso", "Course name", "Nombre del curso"],
  ["Instituição", "Institution", "Institución"],
  ["Conclusão", "Completion", "Finalización"],
  ["Outros cursos", "Additional courses", "Otros cursos"],
  ["+ Adicionar curso", "+ Add course", "+ Añadir curso"],
  ["Curso complementar", "Additional course", "Curso complementario"],
  ["Remover curso", "Remove course", "Eliminar curso"],
  ["Duração (horas)", "Duration (hours)", "Duración (horas)"],
  ["Histórico profissional", "Employment history", "Historial profesional"],
  ["Adicione suas experiências profissionais mais relevantes.", "Add your most relevant professional experience.", "Añade tus experiencias profesionales más relevantes."],
  ["+ Adicionar experiência", "+ Add experience", "+ Añadir experiencia"],
  ["Experiência profissional", "Professional experience", "Experiencia profesional"],
  ["Remover experiência", "Remove experience", "Eliminar experiencia"],
  ["Último cargo", "Most recent position", "Último cargo"],
  ["Início", "Start", "Inicio"],
  ["Término", "End", "Fin"],
  ["Descrição das principais atividades", "Description of main activities", "Descripción de las principales actividades"],
  ["Informações complementares", "Additional information", "Información complementaria"],
  ["Conte outras informações que considere importantes", "Share any other information you consider relevant", "Incluye cualquier otra información que consideres relevante"],
  ["Declaro que li e estou ciente da Política de Privacidade do Portal de Vagas da Contum. Compreendo que meus dados serão utilizados para administrar meu currículo e processar minha candidatura.", "I confirm that I have read and understood Contum Careers Portal Privacy Policy. I understand that my data will be used to manage my résumé and process my application.", "Declaro que he leído y comprendido la Política de Privacidad del Portal de Empleo de Contum. Entiendo que mis datos se utilizarán para gestionar mi currículum y procesar mi candidatura."],
  ["Política de Privacidade do Portal de Vagas da Contum", "Contum Careers Portal Privacy Policy", "Política de Privacidad del Portal de Empleo de Contum"],
  ["Política de Privacidade do Portal de Vagas", "Careers Portal Privacy Policy", "Política de Privacidad del Portal de Empleo"],
  ["Autorizo a Contum a analisar meu perfil e entrar em contato sobre futuras oportunidades internas compatíveis. Posso revogar esta autorização a qualquer momento.", "I authorize Contum to review my profile and contact me about suitable future internal opportunities. I may withdraw this authorization at any time.", "Autorizo a Contum a analizar mi perfil y contactarme sobre futuras oportunidades internas compatibles. Puedo revocar esta autorización en cualquier momento."],
  ["Ao selecionar “Enviar candidatura”, você solicita a utilização do seu currículo neste processo seletivo. O cadastro do currículo, isoladamente, não representa candidatura automática a outras vagas.", "By selecting “Submit application”, you request that your résumé be used in this recruitment process. Registering your résumé alone does not constitute an automatic application for other positions.", "Al seleccionar “Enviar candidatura”, solicitas que tu currículum se utilice en este proceso de selección. Registrar el currículum por sí solo no supone una candidatura automática a otras vacantes."],
);

let currentLanguage = localStorage.getItem("contumLang") || "pt";
const originalTextNodes = new WeakMap();
const normalizeTranslationKey = (value = "") => value.trim().replace(/\s+/g, " ");
const translationDictionaries = new Map();

function getDictionary(language = currentLanguage) {
  if (translationDictionaries.has(language)) return translationDictionaries.get(language);
  const index = language === "en" ? 1 : language === "es" ? 2 : 0;
  const dictionary = new Map(phrases.map((phrase) => [normalizeTranslationKey(phrase[0]), phrase[index]]));
  translationDictionaries.set(language, dictionary);
  return dictionary;
}

function translateValue(value, language = currentLanguage) {
  return getDictionary(language).get(normalizeTranslationKey(value)) || value;
}

function translatePage(language) {
  currentLanguage = ["pt", "en", "es"].includes(language) ? language : "pt";
  localStorage.setItem("contumLang", currentLanguage);
  document.documentElement.lang = currentLanguage === "pt" ? "pt-BR" : currentLanguage;
  const dictionary = getDictionary(currentLanguage);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    if (["SCRIPT", "STYLE"].includes(node.parentElement?.tagName)) return;
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    const source = originalTextNodes.get(node);
    const original = normalizeTranslationKey(source);
    const leading = node.nodeValue.match(/^\s*/)[0];
    const trailing = node.nodeValue.match(/\s*$/)[0];
    node.nodeValue = leading + (dictionary.get(original) || original) + trailing;
  });

  document.querySelectorAll("[placeholder], [aria-label], [title], [alt]").forEach((element) => {
    ["placeholder", "aria-label", "title", "alt"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const dataKey = `original${attribute.replace(/-([a-z])/g, (_, char) => char.toUpperCase()).replace(/^./, (char) => char.toUpperCase())}`;
      if (!element.dataset[dataKey]) element.dataset[dataKey] = element.getAttribute(attribute);
      const original = element.dataset[dataKey];
      element.setAttribute(attribute, dictionary.get(normalizeTranslationKey(original)) || original);
    });
  });

  const originalTitle = document.documentElement.dataset.originalTitle || document.title;
  document.documentElement.dataset.originalTitle = originalTitle;
  document.title = dictionary.get(normalizeTranslationKey(originalTitle)) || originalTitle;

  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  renderGlobalSearch(searchField?.value || "");
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.lang === currentLanguage) return;
    if (window.gsap && !prefersReducedMotion.matches) {
      gsap.to("main, .footer", {
        opacity: 0.35,
        duration: 0.12,
        onComplete: () => {
          translatePage(button.dataset.lang);
          gsap.to("main, .footer", { opacity: 1, duration: 0.22 });
        },
      });
    } else {
      translatePage(button.dataset.lang);
    }
  });
});

translatePage(currentLanguage);

/* Campos repetíveis do currículo: cursos e experiências profissionais. */
document.querySelectorAll("[data-add-repeat]").forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.addRepeat;
    const list = document.querySelector(`[data-repeat-list="${type}"]`);
    const source = list?.querySelector("[data-repeat-item]");
    if (!list || !source) return;

    const item = source.cloneNode(true);
    item.querySelectorAll("input, textarea, select").forEach((field) => {
      if (field.type === "checkbox" || field.type === "radio") field.checked = false;
      else field.value = "";
    });
    list.appendChild(item);

    if (window.gsap && !prefersReducedMotion.matches) {
      gsap.from(item, { opacity: 0, y: 12, duration: 0.3, ease: "power2.out" });
    }
    item.querySelector("input, textarea, select")?.focus();
  });
});

document.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-repeat]");
  if (!removeButton) return;
  const item = removeButton.closest("[data-repeat-item]");
  const list = item?.parentElement;
  if (!item || !list) return;

  if (list.querySelectorAll("[data-repeat-item]").length === 1) {
    item.querySelectorAll("input, textarea, select").forEach((field) => {
      if (field.type === "checkbox" || field.type === "radio") field.checked = false;
      else field.value = "";
    });
    return;
  }

  if (window.gsap && !prefersReducedMotion.matches) {
    gsap.to(item, { opacity: 0, height: 0, margin: 0, paddingTop: 0, paddingBottom: 0, duration: 0.22, onComplete: () => item.remove() });
  } else {
    item.remove();
  }
});

// Interações sutis com GSAP, sem alterar o design do site.
if (window.gsap && !prefersReducedMotion.matches) {
  gsap.from(".header", {
    opacity: 0,
    y: -18,
    duration: 0.65,
    ease: "power3.out",
    clearProps: "transform",
  });

  gsap.from(".header .logo, .header .nav > *, .header .language", {
    opacity: 0,
    y: -8,
    duration: 0.42,
    stagger: 0.045,
    delay: 0.14,
    ease: "power2.out",
    clearProps: "transform",
  });

  document.querySelectorAll(".nav a, .search-trigger, .language button").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      if (window.innerWidth > 900) gsap.to(item, { y: -2, duration: 0.18, ease: "power2.out" });
    });
    item.addEventListener("mouseleave", () => {
      if (window.innerWidth > 900) gsap.to(item, { y: 0, duration: 0.18, ease: "power2.out" });
    });
  });

  document.querySelector(".header .logo")?.addEventListener("mouseenter", (event) => {
    gsap.to(event.currentTarget, { scale: 1.025, duration: 0.22, ease: "power2.out" });
  });
  document.querySelector(".header .logo")?.addEventListener("mouseleave", (event) => {
    gsap.to(event.currentTarget, { scale: 1, duration: 0.22, ease: "power2.out" });
  });

  gsap.from(".hero-content,.page-hero>*", {
    opacity: 0,
    y: 22,
    duration: 0.8,
    stagger: 0.1,
    ease: "power2.out",
  });
  if (window.ScrollTrigger) {
    document.querySelectorAll(".reveal").forEach((section) => {
      gsap.from(section, {
        scrollTrigger: { trigger: section, start: "top 82%" },
        opacity: 0,
        y: 28,
        duration: 0.75,
        ease: "power2.out",
        clearProps: "transform",
      });
    });
  }
}

/* ALTERAÇÃO DO MENU DURANTE O SCROLL */

const siteHeader = document.querySelector(".header");

function updateHeaderOnScroll() {
  if (!siteHeader) return;

  if (window.scrollY > 40) {
    siteHeader.classList.add("header-scrolled");
  } else {
    siteHeader.classList.remove("header-scrolled");
  }
}

let headerScrollTicking = false;
window.addEventListener("scroll", () => {
  if (headerScrollTicking) return;
  headerScrollTicking = true;
  window.requestAnimationFrame(() => {
    updateHeaderOnScroll();
    headerScrollTicking = false;
  });
}, { passive: true });

updateHeaderOnScroll();
