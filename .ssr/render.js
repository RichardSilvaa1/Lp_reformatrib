import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { ArrowUpRight, ArrowRight, X, Menu, Calculator, CalendarDays, ChevronLeft, ChevronRight, FileUp, CreditCard, BriefcaseBusiness, Files, Store, Check, ScanLine, ListChecks, Landmark, FileCheck2, Percent, RotateCcw, Info, ReceiptText, TrendingDown, Building2, PackageOpen, ChartNoAxesCombined, FileSpreadsheet, ArrowLeftRight, ChartPie, Users, ShieldCheck, Plus } from "lucide-react";
import { createContext, useState, useRef, useEffect, useContext } from "react";
const plans = [
  {
    id: "basico",
    name: "Básico",
    cents: 4990,
    summary: "Para formar o preço e acompanhar os custos de uma empresa.",
    capacity: ["500 produtos", "1 empresa", "1 pessoa", "10 notas por mês"],
    features: ["Calculadora, biblioteca e calendário", "Simulações salvas", "Cadastro e comparação de fornecedores", "Relatórios de custo, margem e lucro", "Notas de compra em XML"]
  },
  {
    id: "profissional",
    name: "Profissional",
    cents: 9990,
    summary: "Para quem recebe muitas notas e quer planejar a transição da reforma tributária.",
    capacity: ["1.000 produtos", "5 empresas", "2 pessoas", "1.000 notas por mês"],
    features: ["Tudo do Básico, incluindo XML", "Notas em ZIP e PDF", "Importação de planilhas", "Gestão de créditos de CBS e IBS", "Simulador da reforma até 2033", "Comparação de cenários", "Todos os relatórios"]
  },
  {
    id: "contador",
    name: "Contador",
    cents: null,
    summary: "Para escritórios contábeis e grupos que acompanham várias empresas.",
    capacity: ["Empresas, pessoas, produtos e notas sob medida"],
    features: ["Tudo do Profissional", "Visão consolidada da carteira"]
  }
];
function startMeasurement() {
  const { ga4, pixel } = window.CONFIG || {};
  const google = /^G-[A-Z0-9]+$/.test(ga4);
  const meta = /^\d+$/.test(pixel);
  const enabled = google || meta;
  const panel = document.querySelector("#cookies");
  const button = document.querySelector("footer [data-cookies]");
  const key = "consentimento-v1-" + (google ? "google" : "") + (meta ? "meta" : "");
  let choice = null;
  try {
    choice = localStorage.getItem(key);
  } catch {
  }
  let active = false;
  function load(src) {
    const s = document.createElement("script");
    s.async = true;
    s.src = src;
    document.head.append(s);
  }
  function start() {
    if (active || !enabled || choice !== "sim") return;
    active = true;
    if (google) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function() {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", /* @__PURE__ */ new Date());
      window.gtag("config", ga4);
      load("https://www.googletagmanager.com/gtag/js?id=" + ga4);
    }
    if (meta) {
      const queue = function(...args) {
        if (queue.callMethod) queue.callMethod(...args);
        else queue.queue.push(args);
      };
      window.fbq = window._fbq = queue;
      queue.push = queue;
      queue.loaded = true;
      queue.version = "2.0";
      queue.queue = [];
      queue("init", pixel);
      queue("track", "PageView");
      load("https://connect.facebook.net/pt_BR/fbevents.js");
    }
  }
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-create]");
    if (!active || !link) return;
    const details = { posicao: link.dataset.create };
    if (google) window.gtag("event", "clique_criar_conta", details);
    if (meta) window.fbq("trackCustom", "CliqueCriarConta", details);
  });
  function choose(value) {
    const revoke = active && value === "nao";
    choice = value;
    try {
      localStorage.setItem(key, choice);
    } catch {
    }
    panel.hidden = true;
    if (revoke) {
      active = false;
      if (google) window["ga-disable-" + ga4] = true;
      if (meta) window.fbq("consent", "revoke");
      location.reload();
    } else start();
  }
  document.querySelector("#optional").textContent = enabled ? "Com sua permissão, usamos " + [google && "Google Analytics", meta && "Pixel da Meta"].filter(Boolean).join(" e ") + " para medir visitas e cliques nos botões de teste e escolha de plano." : "A medição opcional está desativada. A calculadora funciona sem cookies de análise.";
  document.querySelector("#reject").hidden = document.querySelector("#accept").hidden = !enabled;
  document.querySelector("#dismiss").hidden = enabled;
  document.querySelector("#dismiss").onclick = () => {
    panel.hidden = true;
    button.focus();
  };
  document.querySelector("#reject").onclick = () => choose("nao");
  document.querySelector("#accept").onclick = () => choose("sim");
  document.querySelectorAll("[data-cookies]").forEach((btn) => btn.onclick = () => {
    panel.hidden = false;
    panel.querySelector("button:not([hidden])").focus();
  });
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      panel.hidden = true;
      button.focus();
    }
  });
  panel.hidden = !enabled || !!choice;
  start();
}
const official = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-conjunto-receita-federal-do-brasil-2013-rfb-e-comite-gestor-do-ibs-2013-cgibs";
const transition = "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda/entenda-a-reforma-tributaria-do-consumo/";
const money = (v) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);
const Access = createContext(null);
const links = [["Como funciona", "/#como-funciona"], ["Recursos", "/#recursos"], ["Planos", "/#planos"], ["Dúvidas", "/#duvidas"], ["Blog", "/blog/"]];
function Logo() {
  return /* @__PURE__ */ jsx("a", { className: "brand", href: "/", "aria-label": "Tributária no Preço, início", children: /* @__PURE__ */ jsx("img", { src: "/logo.webp", width: "465", height: "154", alt: "Tributária no Preço" }) });
}
function CTA({ position, login = false, label = "Iniciar teste", plan }) {
  const { urls, open } = useContext(Access);
  let url = login ? urls.login : urls.signup;
  if (plan && url) {
    const target = new URL(url);
    target.searchParams.set("plano", plan);
    url = target.href;
  }
  return /* @__PURE__ */ jsx(
    "a",
    {
      "data-create": login ? void 0 : position,
      "data-login": login ? "" : void 0,
      href: url || "#aviso",
      onClick: (e) => {
        if (!url) {
          e.preventDefault();
          open(login ? "login" : plan || "teste");
        }
      },
      className: login ? "enter" : "cta",
      children: login ? "Entrar" : /* @__PURE__ */ jsxs(Fragment, { children: [
        label,
        " ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 19, strokeWidth: 2.1 })
      ] })
    }
  );
}
function talk(number, topic) {
  return "https://wa.me/" + number + "?text=" + encodeURIComponent("Olá! Quero saber mais sobre " + topic + " do Tributária no Preço.");
}
function ContactCTA() {
  const { urls } = useContext(Access);
  const href = urls.phone ? talk(urls.phone, "o plano Contador ou uma proposta personalizada") : urls.contact;
  return /* @__PURE__ */ jsxs("a", { className: "cta", "data-contact": "contador", href: href || "#contato", target: "_blank", rel: "noopener noreferrer", children: [
    "Fale com a gente ",
    /* @__PURE__ */ jsx(ArrowUpRight, { size: 19 })
  ] });
}
function Header({ path }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    function dismiss(e) {
      if (e.key === "Escape") {
        setExpanded(false);
        ref.current.focus();
      }
      if (!e.target.closest?.("header") && !e.key) setExpanded(false);
    }
    if (!expanded) return;
    for (const k of ["keydown", "focusin", "pointerdown"]) document.addEventListener(k, dismiss);
    return () => {
      for (const k of ["keydown", "focusin", "pointerdown"]) document.removeEventListener(k, dismiss);
    };
  }, [expanded]);
  return /* @__PURE__ */ jsxs("header", { children: [
    /* @__PURE__ */ jsx("a", { className: "skip", href: "#principal", children: "Ir para o conteúdo" }),
    /* @__PURE__ */ jsxs("div", { className: "wrap bar flex items-center justify-between", children: [
      /* @__PURE__ */ jsx(Logo, {}),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "toggle",
          ref,
          "aria-label": expanded ? "Fechar menu" : "Abrir menu",
          "aria-expanded": expanded,
          "aria-controls": "menu",
          onClick: () => setExpanded(!expanded),
          children: expanded ? /* @__PURE__ */ jsx(X, {}) : /* @__PURE__ */ jsx(Menu, {})
        }
      ),
      /* @__PURE__ */ jsxs("nav", { id: "menu", "aria-label": "Principal", className: expanded ? "expanded" : "", onClick: () => setExpanded(false), children: [
        links.map(([name2, url]) => /* @__PURE__ */ jsx("a", { href: url, "aria-current": path.startsWith(url) ? "page" : void 0, children: name2 }, url)),
        /* @__PURE__ */ jsx(CTA, { login: true })
      ] }),
      /* @__PURE__ */ jsx(CTA, { position: "menu" })
    ] })
  ] });
}
function Shell({ children, path }) {
  const [urls, setUrls] = useState({});
  const [intent, setIntent] = useState("teste");
  const selected = plans.find((plan) => plan.id === intent && plan.cents !== null);
  const isLogin = intent === "login";
  const modal = useRef(null);
  useEffect(() => {
    const { sistema, email, whatsapp } = window.CONFIG || {};
    let params = [...new URLSearchParams(location.search)].filter(([name2]) => /^utm_/i.test(name2));
    try {
      if (params.length) sessionStorage.setItem("utm", JSON.stringify(params));
      else params = JSON.parse(sessionStorage.getItem("utm") || "[]");
    } catch {
    }
    const contact = email ? "mailto:" + email : whatsapp ? "https://wa.me/" + whatsapp.replace(/\D/g, "") : null;
    const base = sistema?.trim().replace(/\/+$/, "");
    const query = new URLSearchParams(params).toString();
    setUrls({ contact, phone: whatsapp?.replace(/\D/g, ""), label: email || whatsapp, login: base && base + "/entrar", signup: base && base + "/criar-conta" + (query ? "?" + query : "") });
    startMeasurement();
    const jump = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.tagName === "DETAILS") target.open = true;
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  return /* @__PURE__ */ jsxs(Access.Provider, { value: { urls, open: (action) => {
    setIntent(action);
    modal.current.showModal();
  } }, children: [
    /* @__PURE__ */ jsx(Header, { path }),
    /* @__PURE__ */ jsx("main", { id: "principal", children }),
    /* @__PURE__ */ jsx("footer", { id: "contato", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap justify-between items-center gap-8", children: [
        /* @__PURE__ */ jsx(Logo, {}),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-x-7 gap-y-1", children: [
          /* @__PURE__ */ jsx("a", { href: "/blog/", children: "Blog" }),
          /* @__PURE__ */ jsx("a", { href: "/termos/", children: "Termos de uso" }),
          /* @__PURE__ */ jsx("a", { href: "/privacidade/", children: "Privacidade" }),
          /* @__PURE__ */ jsx("button", { "data-cookies": "", children: "Cookies" }),
          urls.contact && /* @__PURE__ */ jsx("a", { href: urls.contact, children: urls.label })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal flex justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsx("span", { children: "Richard Santos Sistemas e Tecnologia LTDA · CNPJ 64.982.166/0001-33" }),
        /* @__PURE__ */ jsx("span", { children: "As simulações são estimativas. Confirme com seu contador." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("dialog", { ref: modal, id: "aviso", "aria-labelledby": "aviso-titulo", children: /* @__PURE__ */ jsxs("form", { method: "dialog", children: [
      /* @__PURE__ */ jsx("h2", { id: "aviso-titulo", children: isLogin ? "Acesso indisponível" : selected ? "Plano " + selected.name : "Teste com XML" }),
      isLogin ? /* @__PURE__ */ jsx("p", { children: "O acesso ao sistema ainda não está ativo nesta página." }) : selected ? /* @__PURE__ */ jsxs("p", { children: [
        "A contratação online ainda não está ativa nesta página. Fale com a equipe para conhecer o plano ",
        selected.name,
        " de ",
        money(selected.cents / 100),
        " por mês."
      ] }) : /* @__PURE__ */ jsx("p", { children: "O envio da sua nota ainda não está disponível nesta página. Veja a demonstração com uma nota de exemplo." }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-5 flex-wrap", children: [
        /* @__PURE__ */ jsx("button", { children: "Fechar" }),
        selected && urls.phone ? /* @__PURE__ */ jsxs("a", { className: "cta", target: "_blank", rel: "noopener noreferrer", href: talk(urls.phone, "o plano " + selected.name), children: [
          "Falar no WhatsApp ",
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 18 })
        ] }) : /* @__PURE__ */ jsxs("a", { className: "cta", href: isLogin ? "/#calculadora" : "/#notas-e-creditos", onClick: () => modal.current.close(), children: [
          isLogin ? "Abrir calculadora" : "Ver demonstração",
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("aside", { id: "cookies", hidden: true, "aria-labelledby": "cookie-title", children: [
      /* @__PURE__ */ jsx("h2", { id: "cookie-title", children: "Preferências de cookies" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Guardamos sua escolha neste navegador. ",
        /* @__PURE__ */ jsx("span", { id: "optional" }),
        " ",
        /* @__PURE__ */ jsx("a", { href: "/privacidade/", children: "Ver privacidade" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-6", children: [
        /* @__PURE__ */ jsx("button", { id: "reject", children: "Recusar" }),
        /* @__PURE__ */ jsx("button", { className: "cta", id: "accept", children: "Aceitar" }),
        /* @__PURE__ */ jsx("button", { id: "dismiss", children: "Fechar" })
      ] })
    ] })
  ] });
}
const examples = [
  { name: "Tênis casual", now: [72, 18, 30], next: [75, 21, 30] },
  { name: "Camiseta básica", now: [30, 8, 12], next: [31, 9, 12] },
  { name: "Mochila urbana", now: [95, 25, 40], next: [98, 30, 40] }
];
function Price({ future = false, values }) {
  const total2 = values.reduce((sum, n) => sum + n, 0);
  return /* @__PURE__ */ jsxs("div", { className: "price " + (future ? "future" : ""), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsx("span", { className: "period", children: future ? "2027" : "Hoje" }),
      /* @__PURE__ */ jsx("svg", { width: "63", height: "24", viewBox: "0 0 63 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: future ? "M1 21 10 17 17 18 30 9 38 14 47 8 52 10 62 2" : "M1 19 12 13 21 15 30 10 38 12 45 6 54 10 62 6", stroke: "currentColor", strokeWidth: "2.1", fill: "none", strokeLinejoin: "round" }) })
    ] }),
    /* @__PURE__ */ jsxs("strong", { children: [
      /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Preço de venda " }),
      money(total2)
    ] }),
    /* @__PURE__ */ jsx("dl", { children: ["Custo", "Impostos", "Lucro"].map((l, i) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("dt", { children: l }),
      /* @__PURE__ */ jsx("dd", { children: money(values[i]) })
    ] }, l)) })
  ] });
}
function Showcase() {
  const [index, setIndex] = useState(0);
  const current = examples[index];
  return /* @__PURE__ */ jsxs("div", { className: "showcase", role: "group", "aria-label": "Exemplos de preço por unidade", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        className: "sculpture",
        fetchPriority: "high",
        alt: "",
        width: "1120",
        height: "1120",
        src: "/percentual.webp",
        srcSet: "/percentual-440.webp 440w, /percentual-640.webp 640w, /percentual-896.webp 896w, /percentual.webp 1120w",
        sizes: "(max-width: 590px) 98vw, (max-width: 940px) min(84vw, 531px), (max-width: 1190px) 50vw, min(42vw, 584px)"
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "deck", "aria-live": "polite", "aria-atomic": "true", children: [
      /* @__PURE__ */ jsx("span", { className: "sr-only", children: current.name }),
      /* @__PURE__ */ jsx(Price, { values: current.now }),
      /* @__PURE__ */ jsx("span", { className: "transfer", children: /* @__PURE__ */ jsx(ArrowRight, { size: 20 }) }),
      /* @__PURE__ */ jsx(Price, { values: current.next, future: true })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "switcher", children: [
      /* @__PURE__ */ jsx("button", { "aria-label": "Exemplo anterior", onClick: () => setIndex((index + examples.length - 1) % examples.length), children: /* @__PURE__ */ jsx(ChevronLeft, { size: 17 }) }),
      /* @__PURE__ */ jsxs("span", { children: [
        "Exemplo ",
        /* @__PURE__ */ jsx("i", {}),
        " ",
        /* @__PURE__ */ jsx("b", { children: current.name })
      ] }),
      /* @__PURE__ */ jsx("button", { "aria-label": "Próximo exemplo", onClick: () => setIndex((index + 1) % examples.length), children: /* @__PURE__ */ jsx(ChevronRight, { size: 17 }) })
    ] })
  ] });
}
function Hero() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap hero-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "pitch", children: [
        /* @__PURE__ */ jsxs("a", { href: "#linha-do-tempo", className: "event", children: [
          /* @__PURE__ */ jsx("i", {}),
          " Reforma tributária ",
          /* @__PURE__ */ jsx("span", {}),
          " 2026 – 2033 ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
        ] }),
        /* @__PURE__ */ jsxs("h1", { children: [
          "Seu preço de ",
          /* @__PURE__ */ jsx("br", {}),
          "2027 não pode ",
          /* @__PURE__ */ jsx("br", {}),
          "ser ",
          /* @__PURE__ */ jsx("em", { children: "um chute." })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Veja quanto custa cada compra e quanto cobrar em cada venda com a chegada da ",
          /* @__PURE__ */ jsx("a", { title: "Contribuição sobre Bens e Serviços", href: "#cbs-ibs", children: "CBS" }),
          " e do ",
          /* @__PURE__ */ jsx("a", { href: "#cbs-ibs", title: "Imposto sobre Bens e Serviços", children: "IBS" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hero-actions", children: [
          /* @__PURE__ */ jsx(CTA, { position: "abertura", label: "Testar com meu XML" }),
          /* @__PURE__ */ jsxs("a", { className: "second", href: "#calculadora", children: [
            /* @__PURE__ */ jsx(Calculator, { size: 19 }),
            "Calcular um preço agora"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("a", { className: "demo-link", href: "#notas-e-creditos", children: [
          "Ver exemplo de importação XML e créditos ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
        ] })
      ] }),
      /* @__PURE__ */ jsx(Showcase, {})
    ] }) }),
    /* @__PURE__ */ jsx("aside", { className: "news", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(CalendarDays, { size: 21 }),
      /* @__PURE__ */ jsxs("p", { children: [
        "A cobrança da CBS está prevista para ",
        /* @__PURE__ */ jsx("strong", { children: "1º de março de 2027." })
      ] }),
      /* @__PURE__ */ jsxs("a", { target: "_blank", rel: "noopener", href: official, children: [
        "Fonte oficial ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 16 })
      ] })
    ] }) })
  ] });
}
const icons = { basico: Store, profissional: Files, contador: BriefcaseBusiness };
function PlanCard({ plan }) {
  const Icon = icons[plan.id];
  const pro = plan.id === "profissional";
  return /* @__PURE__ */ jsxs("article", { className: pro ? "tier tier-pro" : "tier", id: "plano-" + plan.id, "aria-labelledby": "title-" + plan.id, children: [
    /* @__PURE__ */ jsxs("div", { className: "tier-heading", children: [
      /* @__PURE__ */ jsx(Icon, { size: 23, strokeWidth: 1.75 }),
      /* @__PURE__ */ jsx("h3", { id: "title-" + plan.id, children: plan.name }),
      pro && /* @__PURE__ */ jsx("span", { children: "ZIP e PDF" }),
      plan.id === "contador" && /* @__PURE__ */ jsx("span", { children: "Personalizado" })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "tier-summary", children: plan.summary }),
    /* @__PURE__ */ jsx("div", { className: "tier-price", children: plan.cents !== null ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("strong", { children: money(plan.cents / 100) }),
      /* @__PURE__ */ jsx("span", { children: "/mês" })
    ] }) : /* @__PURE__ */ jsx("strong", { className: "quote", children: "Sob consulta" }) }),
    plan.cents !== null ? /* @__PURE__ */ jsx(CTA, { position: "plano_" + plan.id, label: "Assinar " + plan.name, plan: plan.id }) : /* @__PURE__ */ jsx(ContactCTA, {}),
    /* @__PURE__ */ jsx("ul", { className: "tier-capacity", children: plan.capacity.map((item) => /* @__PURE__ */ jsxs("li", { children: [
      /* @__PURE__ */ jsx(Check, { size: 17 }),
      item
    ] }, item)) }),
    /* @__PURE__ */ jsx("ul", { className: "tier-includes", children: plan.features.map((item) => /* @__PURE__ */ jsxs("li", { children: [
      /* @__PURE__ */ jsx(Check, { size: 17 }),
      item
    ] }, item)) })
  ] });
}
function Plans() {
  return /* @__PURE__ */ jsxs("section", { id: "planos", className: "wrap section pricing", "aria-labelledby": "pricing-title", children: [
    /* @__PURE__ */ jsxs("div", { className: "intro-title", children: [
      /* @__PURE__ */ jsx("span", { className: "eyeline", children: "Planos e preços" }),
      /* @__PURE__ */ jsxs("h2", { id: "pricing-title", children: [
        "Escolha o plano para ",
        /* @__PURE__ */ jsx("em", { children: "seu negócio." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "trial-banner", id: "teste", children: [
      /* @__PURE__ */ jsx("span", { className: "trial-icon", children: /* @__PURE__ */ jsx(FileUp, { size: 26, strokeWidth: 1.7 }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { children: "Teste com 1 nota em XML e até 5 produtos" }),
        /* @__PURE__ */ jsx("p", { children: "Sem cartão e sem prazo. O teste inclui 1 empresa e 1 pessoa. Assine quando quiser ampliar os limites ou liberar mais recursos." })
      ] }),
      /* @__PURE__ */ jsx(CTA, { position: "teste_xml", label: "Testar com meu XML" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "plan-grid", children: plans.map((plan) => /* @__PURE__ */ jsx(PlanCard, { plan }, plan.id)) }),
    /* @__PURE__ */ jsxs("p", { className: "billing-note", children: [
      /* @__PURE__ */ jsx(CreditCard, { size: 18 }),
      "Pagamento mensal por Pix ou cartão."
    ] })
  ] });
}
const stages = [
  {
    label: "Nota de compra",
    icon: Files,
    title: "Quanto cobrar por cada item da nota?",
    text: "Importe o XML da nota fiscal eletrônica (NF-e) de produtos. Revise os itens, escolha a margem ou o multiplicador sobre o custo e confira as sugestões de preço. Ao confirmar, você atualiza o cadastro dos produtos."
  },
  {
    label: "Créditos",
    icon: ScanLine,
    title: "Quanto do crédito já foi liberado?",
    text: "Acompanhe os créditos da Contribuição sobre Bens e Serviços (CBS) e do Imposto sobre Bens e Serviços (IBS) por nota e fornecedor. Veja quanto está pendente, liberado ou já utilizado."
  },
  {
    label: "Conferência",
    icon: ListChecks,
    title: "O saldo do mês bate com o do Fisco?",
    text: "Envie os XMLs das notas emitidas ou digite os totais. O sistema desconta os créditos liberados e compara o saldo esperado com o da apuração. Se houver diferença, veja o que revisar com o contador."
  }
];
function Purchase() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "sample-file", children: [
      /* @__PURE__ */ jsx(FileCheck2, { size: 23 }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("b", { children: "NF-e 1042" }),
        /* @__PURE__ */ jsx("small", { children: "Tênis casual · 20 unidades" })
      ] }),
      /* @__PURE__ */ jsx("span", { children: "XML" })
    ] }),
    /* @__PURE__ */ jsxs("dl", { className: "sample-rows", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Custo por unidade" }),
        /* @__PURE__ */ jsx("dd", { children: money(72) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Preço sugerido hoje" }),
        /* @__PURE__ */ jsx("dd", { children: money(120) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Preço sugerido em 2027" }),
        /* @__PURE__ */ jsx("dd", { children: money(126) })
      ] })
    ] })
  ] });
}
const credits = [
  { invoice: "1042", total: 120, released: 120 },
  { invoice: "1058", total: 80, released: 60 }
];
const released = credits.reduce((sum, c) => sum + c.released, 0);
const total = credits.reduce((sum, c) => sum + c.total, 0);
function Credits() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "balance", children: [
      /* @__PURE__ */ jsx("p", { children: "Crédito de CBS liberado" }),
      /* @__PURE__ */ jsx("strong", { children: money(released) }),
      " ",
      /* @__PURE__ */ jsxs("span", { children: [
        "de ",
        money(total)
      ] }),
      /* @__PURE__ */ jsx("div", { className: "meter", children: /* @__PURE__ */ jsx("i", { style: { width: released / total * 100 + "%" } }) }),
      /* @__PURE__ */ jsxs("div", { className: "meter-labels", children: [
        /* @__PURE__ */ jsx("span", { children: "Liberado" }),
        /* @__PURE__ */ jsxs("span", { children: [
          money(total - released),
          " pendentes"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("ul", { children: credits.map((c) => /* @__PURE__ */ jsxs("li", { className: "credit-line", children: [
      /* @__PURE__ */ jsxs("b", { children: [
        "NF-e ",
        c.invoice
      ] }),
      /* @__PURE__ */ jsx("span", { className: c.total === c.released ? "paid" : "partial", children: c.total === c.released ? "Liberado" : "Liberado em parte" }),
      /* @__PURE__ */ jsx("strong", { children: money(c.released) })
    ] }, c.invoice)) })
  ] });
}
function Conference() {
  const debits = 500;
  const expected = debits - released;
  const presented = 300;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("dl", { className: "sample-rows", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "CBS das notas emitidas" }),
        /* @__PURE__ */ jsx("dd", { children: money(debits) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Créditos liberados" }),
        /* @__PURE__ */ jsxs("dd", { children: [
          "− ",
          money(released)
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Saldo esperado" }),
        /* @__PURE__ */ jsx("dd", { children: money(expected) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: "Saldo da Receita" }),
        /* @__PURE__ */ jsx("dd", { children: money(presented) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "review-alert", children: [
      /* @__PURE__ */ jsxs("b", { children: [
        "Diferença de ",
        money(Math.abs(presented - expected))
      ] }),
      /* @__PURE__ */ jsx("br", {}),
      "Confira o crédito pendente da NF-e 1058."
    ] })
  ] });
}
function InvoiceDemo() {
  const [active, setActive] = useState(1);
  const stage = stages[active];
  return /* @__PURE__ */ jsxs("div", { id: "notas-e-creditos", className: "fiscal-demo", children: [
    /* @__PURE__ */ jsxs("div", { className: "demo-copy", children: [
      /* @__PURE__ */ jsx("span", { className: "eyeline", children: active === 0 ? "Todos os planos" : "Profissional e Contador" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Da nota fiscal à ",
        /* @__PURE__ */ jsx("em", { children: "conferência do mês." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "demo-options", role: "group", "aria-label": "Etapas do exemplo", children: stages.map(({ label, icon: Icon }, i) => /* @__PURE__ */ jsxs("button", { "aria-pressed": active === i, "aria-controls": "demo-screen", onClick: () => setActive(i), children: [
        /* @__PURE__ */ jsx(Icon, { size: 17 }),
        label
      ] }, label)) }),
      /* @__PURE__ */ jsxs("div", { className: "demo-info", "aria-live": "polite", children: [
        /* @__PURE__ */ jsx("h3", { children: stage.title }),
        /* @__PURE__ */ jsx("p", { children: stage.text })
      ] }),
      /* @__PURE__ */ jsxs("a", { className: "more", href: "/blog/creditos-cbs-por-nota/", children: [
        "Como conferir um crédito de CBS ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 17 })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "demo-frame", children: /* @__PURE__ */ jsxs("div", { className: "mini-screen", id: "demo-screen", children: [
      /* @__PURE__ */ jsxs("div", { className: "mini-bar", children: [
        /* @__PURE__ */ jsx("img", { src: "/icone.webp", width: "24", height: "24", loading: "lazy", decoding: "async", alt: "" }),
        "Tributária no Preço ",
        /* @__PURE__ */ jsx("span", { children: "Exemplo" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mini-inner", children: [
        /* @__PURE__ */ jsxs("div", { className: "mini-title", children: [
          /* @__PURE__ */ jsx("b", { children: ["Itens e preços", "Créditos tributários", "Conferência de CBS"][active] }),
          /* @__PURE__ */ jsx("span", { children: active === 0 ? "Por unidade" : "Abril de 2027" })
        ] }),
        [/* @__PURE__ */ jsx(Purchase, {}), /* @__PURE__ */ jsx(Credits, {}), /* @__PURE__ */ jsx(Conference, {})][active]
      ] }, active)
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "connection", children: [
      /* @__PURE__ */ jsx(Landmark, { size: 22 }),
      /* @__PURE__ */ jsxs("p", { children: [
        /* @__PURE__ */ jsx("b", { children: "Consulta à Receita Federal." }),
        " Com a conexão ativa e a autorização da empresa, o sistema consulta créditos e débitos de CBS. Para o IBS, você informa o saldo do portal do Comitê Gestor. A conferência começa com a cobrança dos tributos e depende do regime da empresa."
      ] })
    ] })
  ] });
}
const initial = ["72,00", "15", "25"];
const labels = ["Custo por unidade", "Impostos e taxas sobre a venda", "Margem desejada"];
function read(value) {
  const raw = value.trim();
  if (/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(raw)) return Number(raw.replaceAll(".", "").replace(",", "."));
  return /^\d+([,.]\d{1,2})?$/.test(raw) ? Number(raw.replace(",", ".")) : NaN;
}
function CalculatorSection() {
  const [values, setValues] = useState(initial);
  const [cost, tax, margin] = values.map(read);
  const invalidCost = !(cost > 0 && cost < 1e9);
  const invalidPercent = !Number.isFinite(tax + margin);
  const over = tax + margin >= 100;
  const error = invalidCost ? "Informe um custo entre R$ 0,01 e R$ 999.999.999,99, com até duas casas decimais." : invalidPercent ? "Use percentuais positivos ou zero, com até duas casas decimais." : over ? "A soma dos impostos, taxas e margem precisa ser menor que 100%." : "";
  const price = cost / (1 - (tax + margin) / 100);
  const parts = [100 - tax - margin, tax, margin];
  return /* @__PURE__ */ jsx("section", { className: "calc-block section wrap", id: "calculadora", children: /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-10 lg:gap-20 items-center", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("span", { className: "eyeline", children: [
        /* @__PURE__ */ jsx(Calculator, { size: 17 }),
        " Sem cadastro"
      ] }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Calculadora de ",
        /* @__PURE__ */ jsx("em", { children: "preço de venda" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "copy", children: "Digite o custo e os percentuais. Veja quanto cobrar para chegar à margem que você escolheu." }),
      /* @__PURE__ */ jsx("div", { className: "fields", children: labels.map((label, i) => /* @__PURE__ */ jsxs("label", { children: [
        label,
        /* @__PURE__ */ jsxs("span", { className: "input-wrap", children: [
          !i && /* @__PURE__ */ jsx("span", { children: "R$" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              inputMode: "decimal",
              value: values[i],
              maxLength: 20,
              "aria-describedby": "erro",
              "aria-invalid": i === 0 ? invalidCost : over || !Number.isFinite(read(values[i])),
              onChange: (e) => setValues(values.map((v, k) => k === i ? e.target.value : v))
            }
          ),
          !!i && /* @__PURE__ */ jsx(Percent, { size: 17 })
        ] })
      ] }, label)) }),
      /* @__PURE__ */ jsx("p", { role: "alert", id: "erro", children: error }),
      /* @__PURE__ */ jsxs("button", { className: "reset", onClick: () => setValues(initial), children: [
        /* @__PURE__ */ jsx(RotateCcw, { size: 16 }),
        "Restaurar exemplo"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "result", children: [
      /* @__PURE__ */ jsxs("div", { "aria-live": "polite", children: [
        /* @__PURE__ */ jsx("span", { children: "Preço de venda por unidade" }),
        /* @__PURE__ */ jsx("output", { children: error ? "—" : money(price) }),
        /* @__PURE__ */ jsx("div", { className: "breakdown", "aria-hidden": "true", children: !error && parts.map((n, i) => /* @__PURE__ */ jsx("i", { style: { width: n + "%" } }, i)) }),
        ["Custo", "Impostos e taxas", "Lucro estimado"].map((name2, i) => /* @__PURE__ */ jsxs("div", { className: "line", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", {}),
            name2
          ] }),
          /* @__PURE__ */ jsx("output", { children: error ? "—" : money(price * parts[i] / 100) })
        ] }, name2))
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "flex gap-2 items-start", children: [
        /* @__PURE__ */ jsx(Info, { size: 17 }),
        "Conta simplificada. Não calcula CBS, IBS nem créditos."
      ] }),
      /* @__PURE__ */ jsx("h3", { children: "Compare este produto com 2027" }),
      /* @__PURE__ */ jsx(CTA, { position: "calculadora" })
    ] })
  ] }) });
}
const pages = {
  "/": { "title": "Reforma tributária e preço de venda | Tributária no Preço", "description": "Calcule o preço de venda, compare custos hoje e em 2027 e acompanhe CBS e IBS na reforma tributária. Teste 1 NF-e em XML e até 5 produtos sem cartão e sem prazo.", "type": "WebPage" },
  "/blog/": { "title": "Blog de reforma tributária e preços | Tributária no Preço", "description": "Guias de formação de preço, margem, CBS e IBS para empresas e contadores do Brasil. Veja exemplos e consulte fontes oficiais da reforma tributária.", "type": "Blog" },
  "/blog/base-de-calculo-cbs-ibs/": { "title": "Base de cálculo da CBS e do IBS no preço de venda", "description": "Veja o que entra e o que sai da base de cálculo da CBS e do IBS: frete, descontos e ICMS. Acompanhe a conta de uma venda de R$ 1.250 em 2027.", "type": "BlogPosting", "article": '\n<p>Você vende 10 pares de tênis, cobra o frete e dá um desconto na nota. Sobre qual valor a Contribuição sobre Bens e Serviços (CBS) e o Imposto sobre Bens e Serviços (IBS) serão calculados? Esse valor é a base de cálculo. Se ela estiver errada, o imposto estimado e o preço de venda também ficam errados.</p>\n<p>A regra é a mesma para os dois tributos e está no artigo 12 da <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm">Lei Complementar 214/2025</a>. O ponto de partida é o valor da operação, ou seja, tudo o que você cobra do cliente naquela venda. Depois, a lei manda retirar alguns itens.</p>\n<h2>O que soma e o que sai da conta?</h2>\n<table>\n<thead><tr><th scope="col">Item da venda</th><th scope="col">Na base de cálculo</th></tr></thead>\n<tbody>\n<tr><td>Preço do produto ou serviço</td><td>Soma</td></tr>\n<tr><td>Frete cobrado por você na venda</td><td>Soma</td></tr>\n<tr><td>Seguro, taxas, juros e multas</td><td>Soma</td></tr>\n<tr><td>Desconto que depende de uma condição futura</td><td>Continua na base</td></tr>\n<tr><td>Desconto dado na própria nota, sem condição</td><td>Sai</td></tr>\n<tr><td>ICMS e ISS da operação, até o fim de 2032</td><td>Sai</td></tr>\n<tr><td>IPI</td><td>Sai</td></tr>\n<tr><td>A própria CBS e o próprio IBS</td><td>Sai</td></tr>\n</tbody>\n</table>\n<p>PIS e Cofins também ficam fora da base enquanto aparecerem na operação. Como a CBS e o IBS não entram na própria conta, eles são calculados “por fora”: primeiro você encontra a base, depois aplica a alíquota.</p>\n<h2>Veja a conta em uma venda de R$ 1.250</h2>\n<p>Imagine uma venda em março de 2027, feita por uma empresa fora do Simples Nacional, de um produto sem redução de alíquota. Os valores são ilustrativos.</p>\n<table>\n<thead><tr><th scope="col">Etapa</th><th scope="col">Valor</th></tr></thead>\n<tbody>\n<tr><td>10 pares de tênis a R$ 120</td><td>R$ 1.200</td></tr>\n<tr><td>Frete cobrado na nota</td><td>+ R$ 80</td></tr>\n<tr><td>Desconto na nota, sem condição</td><td>− R$ 30</td></tr>\n<tr><td>Valor da venda</td><td>R$ 1.250</td></tr>\n<tr><td>ICMS destacado, já incluído no valor da venda</td><td>− R$ 250</td></tr>\n<tr><td><strong>Base de cálculo da CBS e do IBS</strong></td><td><strong>R$ 1.000</strong></td></tr>\n<tr><td>CBS de 10,4%</td><td>R$ 104</td></tr>\n<tr><td>IBS de 0,1%</td><td>R$ 1</td></tr>\n</tbody>\n</table>\n<p>Se você esquecesse de retirar o ICMS, aplicaria os 10,4% sobre R$ 1.250 e chegaria a R$ 130 de CBS. São R$ 26 a mais em uma única venda.</p>\n<p>As alíquotas de 10,4% e 0,1% estão no <a href="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-conjunto-receita-federal-do-brasil-2013-rfb-e-comite-gestor-do-ibs-2013-cgibs">comunicado da Receita Federal e do Comitê Gestor do IBS</a>. Você também pode encontrar o número 10,5% para a CBS. Essa é a alíquota de referência fixada pelo Senado. Em 2027, a CBS cobrada fica 0,1 ponto abaixo dela.</p>\n<h2>Por que o tipo de desconto muda o imposto?</h2>\n<p>O desconto só diminui a base quando aparece na nota e não depende de algo que ainda vai acontecer. No exemplo, os R$ 30 saíram porque o cliente já comprou com o preço menor.</p>\n<p>Agora imagine que os mesmos R$ 30 só valessem se o cliente pagasse o boleto até o vencimento. Nesse caso, o desconto depende de uma condição e continua na base. Antes de criar uma campanha, defina qual dos dois tipos você vai oferecer.</p>\n<h2>O que isso muda no seu preço?</h2>\n<p>Somar 10,5% ao preço de hoje pode levar a um valor errado. O preço atual pode ter PIS e Cofins embutidos, e a CBS substitui essas contribuições. Refaça a conta a partir do custo, sem os tributos que deixam de existir, e confira <a href="/blog/creditos-cbs-por-nota/">os créditos das suas compras</a>.</p>\n<p>Em seguida, veja se a margem ainda cobre suas despesas e o lucro. O guia sobre <a href="/blog/preco-de-venda/">como calcular o preço de venda</a> mostra essa etapa.</p>\n<h2>O que conferir antes de março?</h2>\n<ul>\n<li>Escolha uma nota de venda recente e separe produto, frete, desconto e ICMS.</li>\n<li>Refaça a base à mão e compare com o valor que o seu sistema emissor calculou.</li>\n<li>Revise os descontos por pagamento em dia, volume ou meta.</li>\n<li>Pergunte ao contador se o produto tem alíquota reduzida ou regra própria.</li>\n<li>Se a empresa é do Simples Nacional, confirme se os novos tributos serão pagos dentro ou fora da guia única (DAS). A conta deste exemplo não vale para quem paga tudo no DAS.</li>\n</ul>\n<p>Pelo comunicado, a cobrança começa em 1º de março de 2027. Em janeiro e fevereiro, a CBS e o IBS aparecem na nota como teste, e PIS, Cofins e IPI seguem as regras atuais. O acordo que definiu a data já vale, mas ainda depende da confirmação do Plenário do Supremo Tribunal Federal.</p>\n<p>Regras conferidas em 28 de dezembro de 2026. Este guia é informativo. Algumas operações têm regras próprias, então confirme o seu caso com o contador.</p>\n' },
  "/blog/preco-de-venda/": { "title": "Como calcular o preço de venda com margem de lucro", "description": "Entenda a diferença entre margem e acréscimo sobre o custo. Veja como chegar ao preço de venda usando o exemplo de um produto que custa R$ 72.", "type": "BlogPosting", "article": '\n<p>Se um item custa R$ 72, acrescentar 25% ao custo dá R$ 90. Sobram R$ 18 antes das taxas. Isso representa 20% do preço que o cliente paga. Para ter margem de 25%, você precisa fazer outra conta.</p>\n<h2>Por que dividir em vez de somar?</h2>\n<p>A margem e as taxas de venda são partes do preço final. Imagine que, a cada R$ 100 vendidos, você reserve R$ 15 para despesas sobre a venda e R$ 25 para lucro. Sobram R$ 60 para cobrir a compra, ou 60% do preço. Esses valores são um exemplo de planejamento.</p>\n<p>Para descobrir o preço inteiro, divida o custo pela parte que precisa cobri-lo. Nesse exemplo, R$ 72 ÷ 0,60 = R$ 120.</p>\n<h2>Confira o resultado de trás para frente</h2>\n<p>Dos R$ 120 recebidos, retire R$ 18 de despesas sobre a venda e R$ 72 de custo. Sobram R$ 30, exatamente um quarto do preço de venda. Se faltou considerar embalagem, frete ou outra despesa, inclua o custo por unidade e repita a conta.</p>\n<p>A calculadora faz essa conta simplificada. Para comparar com 2027, confira também os créditos possíveis na compra e <a href="/blog/consultar-cbs-ibs/">as regras dos novos tributos</a> com seu contador.</p>\n' },
  "/blog/consultar-cbs-ibs/": { "title": "Onde consultar CBS e IBS para o preço de 2027", "description": "Saiba quais dados separar da nota de compra e onde consultar as regras da reforma tributária para comparar custos e preços de venda em 2027.", "type": "BlogPosting", "article": '\n<p>A Contribuição sobre Bens e Serviços (CBS) é federal. O Imposto sobre Bens e Serviços (IBS) é compartilhado entre estados, municípios e Distrito Federal. Para entender o efeito de cada um no seu preço, comece pela operação que você quer comparar.</p>\n<h2>Quais dados separar?</h2>\n<p>Escolha um item da nota de compra. Anote a descrição, a classificação fiscal, a data, a origem e o destino da operação. Separe o frete e os descontos. Confira também os regimes tributários do fornecedor e da sua empresa.</p>\n<h2>Onde verificar o cálculo?</h2>\n<p>Acesse a <a href="https://consumo.tributos.gov.br/servico/calcular-tributos-consumo/calculadora">calculadora oficial de tributos sobre o consumo</a> e escolha a simulação da sua operação. Confira com o contador se a classificação está correta e quais créditos podem ser usados.</p>\n<h2>Quando começa a cobrança?</h2>\n<p>O <a href="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-conjunto-receita-federal-do-brasil-2013-rfb-e-comite-gestor-do-ibs-2013-cgibs">comunicado conjunto da Receita Federal e do Comitê Gestor do IBS</a> prevê o início em 1º de março de 2027. O acordo foi submetido ao Plenário do Supremo Tribunal Federal. Consulte a fonte antes de atualizar a tabela de preços.</p>\n<h2>O que comparar na venda?</h2>\n<p>Coloque lado a lado o custo depois dos créditos, as despesas sobre a venda e o lucro em reais. Repita a análise a cada <a href="https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda/entenda-a-reforma-tributaria-do-consumo/">etapa da transição</a>. Para entender a relação entre custo e margem, veja <a href="/blog/preco-de-venda/">como calcular o preço de venda</a>.</p>\n<p>Já tem a nota em mãos? Veja <a href="/blog/creditos-cbs-por-nota/">como conferir o crédito de CBS por nota</a>.</p>' },
  "/termos/": { "title": "Termos de uso | Tributária no Preço", "description": "Estas condições se aplicam à página de apresentação, ao blog e à calculadora pública do Tributária no Preço.", "type": "WebPage", "article": '<p>Estas condições se aplicam à página de apresentação, ao blog e à calculadora pública do Tributária no Preço.</p>\n<h2>Finalidade</h2><p>Os materiais ajudam você a entender a formação de preços. Os produtos e valores apresentados no comparativo são exemplos ilustrativos. As estimativas dependem dos dados usados e das regras em vigor para cada operação.</p>\n<h2>Limites da calculadora</h2><p>A calculadora usa o custo e os percentuais informados por você. Ela não apura tributos nem créditos fiscais. Confirme as decisões com o seu contador e confira as fontes oficiais antes de alterar preços ou emitir notas.</p>\n<h2>Teste e assinatura</h2><p>O teste é sem cartão e sem prazo. Inclui 1 empresa, 1 pessoa, 1 nota fiscal de produtos em XML e até 5 produtos. Ao atingir o limite, você escolhe se quer contratar um dos <a href="/#planos">planos</a>. Atingir o limite não gera cobrança automática. A assinatura mensal depende da sua confirmação.</p>\n<p>Saiba como usamos dados de navegação em <a href="/privacidade/">Privacidade e cookies</a>.</p>\n<h2>Responsável pelo site</h2><p>Richard Santos Sistemas e Tecnologia LTDA, CNPJ 64.982.166/0001-33. </p>' },
  "/privacidade/": { "title": "Privacidade e cookies | Tributária no Preço", "description": "Esta página explica como o site de apresentação do Tributária no Preço usa os dados da sua visita.", "type": "WebPage", "article": "<p>Esta página explica como o site de apresentação do Tributária no Preço usa os dados da sua visita.</p>\n<h2>Calculadora e navegação</h2>\n<p>Os valores da calculadora são processados no seu navegador. O site não envia esses valores ao servidor. A hospedagem pode processar dados técnicos da conexão, como endereço de rede, horário e página solicitada, para entregar o conteúdo.</p>\n<p>Quando você chega por uma campanha, os parâmetros de origem que começam por <code>utm_</code> são guardados na sessão do navegador e repassados ao link de cadastro. A sessão normalmente termina ao fechar a aba.</p>\n<h2>Cookies e medição opcional</h2>\n<p>Quando configurados, o Google Analytics e o Pixel da Meta só são carregados depois do seu aceite. Eles podem utilizar cookies, informações do dispositivo, endereço de rede e dados da página para medir visitas e cliques nos botões de teste e de escolha de plano.</p>\n<p>Você pode recusar ou rever a escolha em <button data-cookies><u>Cookies</u></button>. A preferência fica no armazenamento local do navegador até ser alterada ou apagada. Ao retirar o aceite, o site interrompe a medição futura. Para apagar cookies já salvos, use as configurações do navegador.</p>\n<h2>Outros serviços</h2>\n<p>Este aviso cobre a página de apresentação e o blog. Ao acessar o sistema ou links externos, consulte as informações de privacidade do serviço de destino.</p>\n<h2>Responsável pelo site</h2><p>Richard Santos Sistemas e Tecnologia LTDA, CNPJ 64.982.166/0001-33. </p>" },
  "/blog/creditos-cbs-por-nota/": { "title": "Como conferir créditos de CBS por nota fiscal", "description": "Aprenda a comparar o XML da nota de compra, o crédito de CBS liberado e o saldo da Receita Federal. Veja um exemplo de conferência mensal.", "type": "BlogPosting", "article": '<p>Uma nota de compra pode mostrar um valor de Contribuição sobre Bens e Serviços (CBS) diferente do que já está liberado para uso. Para entender a diferença, confira a nota e a apuração da empresa no mesmo período.</p>\n<h2>1. Comece pela nota de compra</h2>\n<p>Em qualquer plano, abra Notas fiscais e envie o XML da nota fiscal eletrônica (NF-e) de produtos. No Básico, você pode importar até 10 notas por mês. O Profissional e o Contador também permitem enviar notas em ZIP e PDF e acompanhar os créditos de CBS e IBS. Confira o fornecedor, a data, o frete, os descontos e os valores antes de confirmar. Ao usar um PDF digitalizado, confira também se o sistema reconheceu todos os itens.</p>\n<h2>2. Compare o valor da nota com o crédito liberado</h2>\n<p>Em Créditos tributários, filtre as compras por fornecedor ou situação. Com a conexão à Receita Federal ativa e a empresa autorizada, o sistema consulta os créditos e débitos de CBS. Uma diferença pode indicar uma nota que falta importar, uma nota ainda ausente na consulta ou um valor que precisa de revisão.</p>\n<p>Imagine que duas notas somem R$ 200 em créditos e apenas R$ 180 estejam liberados. Nesse exemplo, os R$ 20 restantes ficam pendentes. A pendência, sozinha, não comprova que o fornecedor deixou de pagar.</p>\n<h2>3. Confira o mês com o contador</h2>\n<p>Envie os XMLs das notas emitidas ou informe os totais. Se a CBS das vendas for de R$ 500 e os créditos liberados somarem R$ 180, o saldo esperado nesse exemplo é R$ 320. Se a apuração mostrar R$ 300, confira se os R$ 20 pendentes foram liberados e se todas as notas do período estão registradas.</p>\n<p>Para o Imposto sobre Bens e Serviços (IBS), a conferência no sistema é manual. Consulte a apuração no portal do Comitê Gestor e informe o saldo. A disponibilidade dos créditos depende do período e do regime da empresa. Confirme o tratamento de cada operação com o contador.</p>\n<h2>O que a consulta mostra?</h2>\n<p>A Receita descreve os valores de créditos e débitos disponíveis na <a href="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/receita-federal-libera-acesso-as-novas-apis-de-apuracao-da-cbs">consulta de apuração da CBS</a>. A conferência no sistema ajuda a investigar diferenças. Ela não emite comprovante de quitação.</p>\n<p><a href="/#notas-e-creditos">Ver o exemplo de conferência</a> ou <a href="/blog/consultar-cbs-ibs/">consultar as fontes oficiais da reforma</a>.</p>' }
};
function Problem() {
  return /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
    /* @__PURE__ */ jsxs("div", { className: "intro-title", children: [
      /* @__PURE__ */ jsx("span", { className: "eyeline", children: "O que muda na prática" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Seu preço ficou igual.",
        /* @__PURE__ */ jsx("br", {}),
        "E o seu ",
        /* @__PURE__ */ jsx("em", { children: "lucro?" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "issues grid md:grid-cols-3", children: [
      [Store, "O fornecedor reajustou", "A próxima compra ficou mais cara. Quanto desse aumento cabe na margem antes de você precisar mudar a etiqueta?"],
      [ReceiptText, "O crédito mudou", "Duas notas de mesmo valor podem ter custos diferentes. Confira os créditos que a sua empresa pode aproveitar."],
      [TrendingDown, "A margem encolheu", "O preço na prateleira continua igual, mas sobra menos em cada venda. Compare o lucro em reais antes de repor o estoque."]
    ].map(([Icon, title, text]) => /* @__PURE__ */ jsxs("article", { children: [
      /* @__PURE__ */ jsx(Icon, { size: 32, strokeWidth: 1.5 }),
      /* @__PURE__ */ jsx("h3", { children: title }),
      /* @__PURE__ */ jsx("p", { children: text })
    ] }, title)) })
  ] });
}
const steps = [
  ["Informe sua empresa", "Indique seu regime tributário e sua atividade para comparar os custos de acordo com a sua operação.", Building2, ["Atividade", "Comércio", "Regime tributário", "Simples Nacional"]],
  ["Cadastre um item", "Importe uma nota de compra em XML e teste com até 5 produtos, sem cartão e sem prazo. O Básico permite importar até 10 notas por mês.", PackageOpen, ["Produto", "Tênis casual", "Custo por unidade", "R$ 72,00"]],
  ["Compare os resultados", "Compare impostos, margem e lucro hoje e em 2027. Na revisão da nota, você escolhe o preço que vai para o cadastro de cada produto.", ChartNoAxesCombined, ["Hoje", "R$ 120,00", "Em 2027", "R$ 126,00"]]
];
function Steps() {
  const [active, setActive] = useState(0);
  const [label, , Icon, data] = steps[active];
  return /* @__PURE__ */ jsx("section", { id: "como-funciona", className: "mist", children: /* @__PURE__ */ jsxs("div", { className: "wrap section grid lg:grid-cols-2 items-center gap-10 lg:gap-20", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("span", { className: "eyeline", children: "Como funciona" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Da nota de compra ",
        /* @__PURE__ */ jsx("br", {}),
        "ao ",
        /* @__PURE__ */ jsx("em", { children: "preço de venda." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "step-list", children: steps.map(([title, text], i) => /* @__PURE__ */ jsxs("div", { className: active === i ? "active" : "", children: [
        /* @__PURE__ */ jsxs("button", { "aria-pressed": active === i, onClick: () => setActive(i), children: [
          /* @__PURE__ */ jsxs("span", { children: [
            "0",
            i + 1
          ] }),
          title,
          /* @__PURE__ */ jsx(ChevronRight, { size: 18 })
        ] }),
        /* @__PURE__ */ jsx("p", { hidden: i !== active, children: text })
      ] }, title)) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "sample", "aria-live": "polite", children: /* @__PURE__ */ jsxs("div", { className: "sheet", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
        /* @__PURE__ */ jsx(Icon, { size: 28 }),
        /* @__PURE__ */ jsx("span", { children: "Exemplo" })
      ] }),
      /* @__PURE__ */ jsx("h3", { children: label }),
      /* @__PURE__ */ jsx("dl", { children: [0, 2].map((i) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: data[i] }),
        /* @__PURE__ */ jsx("dd", { children: data[i + 1] })
      ] }, i)) }),
      /* @__PURE__ */ jsx("div", { className: "flex gap-2 mt-7", children: steps.map((_, i) => /* @__PURE__ */ jsx("div", { className: i <= active ? "done" : "" }, i)) })
    ] }, active) })
  ] }) });
}
const advanced = "Profissional e Contador";
const basic = "A partir do Básico";
const tools = [
  [Files, "Importe notas de compra", "Use o XML da nota para conferir o custo de cada item. No Profissional e no Contador, você também pode enviar arquivos ZIP e PDF.", basic],
  [FileSpreadsheet, "Atualize até 10 mil linhas", "Importe produtos em planilhas do Excel ou em arquivos de texto com colunas (CSV). Confira os itens antes de atualizar o catálogo.", advanced],
  [ArrowLeftRight, "Compare fornecedores", "Veja as ofertas para o mesmo produto e compare o custo depois dos créditos. Salve as simulações para rever a conta depois.", basic],
  [ChartNoAxesCombined, "Simule a reforma até 2033", "Compare de dois a quatro cenários do mesmo tipo. Veja como as mudanças afetam o preço, os tributos e o lucro por unidade.", advanced],
  [ChartPie, "Encontre margens apertadas", "Baixe os relatórios de custo, margem e lucro em PDF, Excel ou CSV. Nos planos Profissional e Contador, veja também quais produtos precisam de reajuste.", basic],
  [Calculator, "Calcule preços e consulte regras", "Cadastre produtos ou serviços. Use a calculadora, consulte a biblioteca e acompanhe as próximas mudanças no calendário da reforma.", "Todos os planos"]
];
function Features() {
  return /* @__PURE__ */ jsxs("section", { id: "recursos", className: "wrap section", children: [
    /* @__PURE__ */ jsx(InvoiceDemo, {}),
    /* @__PURE__ */ jsxs("div", { className: "section-title", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "eyeline", children: "Mais recursos" }),
        /* @__PURE__ */ jsxs("h2", { children: [
          "O que mudou no custo ",
          /* @__PURE__ */ jsx("br", {}),
          "de ",
          /* @__PURE__ */ jsx("em", { children: "cada produto?" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("p", { children: "Compare compras, teste preços e leve os relatórios para a próxima conversa com seu contador." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "tools grid md:grid-cols-2 lg:grid-cols-3 gap-4", children: tools.map(([Icon, title, text, plan]) => /* @__PURE__ */ jsxs("article", { children: [
      /* @__PURE__ */ jsx(Icon, { size: 31, strokeWidth: 1.5 }),
      /* @__PURE__ */ jsx("h3", { children: title }),
      /* @__PURE__ */ jsx("p", { children: text }),
      /* @__PURE__ */ jsxs("a", { href: "#planos", children: [
        plan,
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 17 })
      ] })
    ] }, title)) })
  ] });
}
const regimes = [
  ["MEI e Simples Nacional", "Separe a compra das despesas", "Se você é microempreendedor individual (MEI), distribua suas despesas mensais entre os itens vendidos. No Simples Nacional, confirme sua faixa de faturamento e os impostos de cada atividade com o contador."],
  ["Lucro Presumido", "Separe as receitas por atividade", "Compare mercadorias e serviços em contas diferentes. Antes de ajustar o preço, confira a tributação de cada operação e se o cliente poderá aproveitar créditos."],
  ["Lucro Real", "Confira os créditos da compra", "Compare o total da nota ao custo depois dos créditos permitidos. Revise frete, devoluções e despesas para avaliar a margem de cada produto."]
];
function Regimes() {
  const [active, setActive] = useState(0);
  function navigate(e, i) {
    const next = { ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3, Home: 0, End: 2 }[e.key];
    if (next === void 0) return;
    e.preventDefault();
    setActive(next);
    document.getElementById("tab" + next).focus();
  }
  return /* @__PURE__ */ jsx("section", { className: "navy", children: /* @__PURE__ */ jsxs("div", { className: "wrap section regimes grid lg:grid-cols-2 gap-9 items-center", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("span", { className: "eyeline", children: "Seu regime tributário" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "O que conferir antes de ",
        /* @__PURE__ */ jsx("em", { children: "definir o preço?" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { role: "tablist", "aria-label": "Regime tributário", className: "flex flex-wrap gap-2", children: regimes.map(([tab], i) => /* @__PURE__ */ jsx(
        "button",
        {
          role: "tab",
          id: "tab" + i,
          "aria-controls": "panel" + i,
          onKeyDown: (e) => navigate(e, i),
          onClick: () => setActive(i),
          tabIndex: active === i ? 0 : -1,
          "aria-selected": active === i,
          children: tab
        },
        tab
      )) }),
      regimes.map(([tab, title, text], i) => /* @__PURE__ */ jsxs("div", { role: "tabpanel", tabIndex: 0, id: "panel" + i, "aria-labelledby": "tab" + i, hidden: active !== i, children: [
        /* @__PURE__ */ jsx("h3", { children: title }),
        /* @__PURE__ */ jsx("p", { children: text })
      ] }, tab))
    ] })
  ] }) });
}
function Calendar() {
  return /* @__PURE__ */ jsxs("section", { id: "linha-do-tempo", className: "wrap section", children: [
    /* @__PURE__ */ jsx("span", { className: "eyeline", children: "Linha do tempo" }),
    /* @__PURE__ */ jsxs("h2", { children: [
      "A reforma tributária ",
      /* @__PURE__ */ jsx("em", { children: "até 2033." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "years grid sm:grid-cols-2 lg:grid-cols-4", children: [
      ["2026", "Ano de testes", "As empresas testam os novos tributos e ajustam a emissão das notas."],
      ["2027", "A CBS substitui PIS e Cofins", "A contribuição federal substitui as contribuições para o Programa de Integração Social e para o Financiamento da Seguridade Social."],
      ["2029 a 2032", "Entrada gradual do IBS", "O IBS entra no lugar do imposto sobre circulação de mercadorias e serviços (ICMS) e do imposto sobre serviços (ISS)."],
      ["2033", "Transição completa", "O novo sistema passa a funcionar por inteiro, com o IBS no lugar de ICMS e ISS."]
    ].map(([year, title, text]) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("b", { children: year }),
      /* @__PURE__ */ jsx("h3", { children: title }),
      /* @__PURE__ */ jsx("p", { children: text })
    ] }, year)) }),
    /* @__PURE__ */ jsxs("p", { className: "sources", children: [
      "A previsão de março de 2027 segue o ",
      /* @__PURE__ */ jsx("a", { href: official, children: "comunicado da Receita Federal" }),
      ". O acordo foi submetido ao Plenário do Supremo Tribunal Federal (STF). ",
      /* @__PURE__ */ jsx("a", { href: transition, children: "Confira as etapas da reforma." })
    ] })
  ] });
}
function Offices() {
  return /* @__PURE__ */ jsxs("section", { className: "offices wrap grid lg:grid-cols-2 gap-5", children: [
    /* @__PURE__ */ jsxs("article", { children: [
      /* @__PURE__ */ jsx(Users, {}),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Uma proposta para ",
        /* @__PURE__ */ jsx("em", { children: "seu escritório." })
      ] }),
      /* @__PURE__ */ jsx("p", { children: "No plano Contador, veja a carteira inteira e confira os custos de cada cliente. Fale com a equipe para definir quantas empresas, pessoas e notas você precisa acompanhar." }),
      /* @__PURE__ */ jsxs("a", { href: "#planos", children: [
        "Ver plano Contador ",
        /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("article", { children: [
      /* @__PURE__ */ jsx(ShieldCheck, {}),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Uma fonte para ",
        /* @__PURE__ */ jsx("em", { children: "cada regra." })
      ] }),
      /* @__PURE__ */ jsx("p", { children: "Cada regra tributária do sistema guarda a norma, o link e a data da conferência. Os cálculos são estimativas. Confirme suas decisões com o contador." }),
      /* @__PURE__ */ jsxs("a", { href: "/blog/consultar-cbs-ibs/", children: [
        "Onde consultar CBS e IBS ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 18 })
      ] })
    ] })
  ] });
}
const questions = [
  ["Preciso aumentar meus preços?", "Depende do custo de compra, dos impostos e da sua margem. Compare o resultado por item antes de mexer na tabela inteira."],
  ["O que são CBS e IBS?", /* @__PURE__ */ jsxs(Fragment, { children: [
    "A CBS é a Contribuição sobre Bens e Serviços, um tributo federal. O IBS é o Imposto sobre Bens e Serviços, compartilhado entre estados, municípios e Distrito Federal. ",
    /* @__PURE__ */ jsx("a", { href: "/blog/consultar-cbs-ibs/", children: "Saiba onde consultar as regras." })
  ] })],
  ["Serve para o Simples Nacional?", "Sim. Informe o regime da empresa e confirme com o contador como tratar os créditos e os impostos de cada venda."],
  ["O sistema substitui o contador?", "Não. O sistema mostra estimativas para comparar preços, e o contador confirma as regras aplicáveis ao seu negócio."],
  ["Como funciona o teste com XML?", "O teste é sem cartão e sem prazo. Uma pessoa pode cadastrar 1 empresa, importar 1 nota de compra em XML e testar até 5 produtos. Você só paga se confirmar uma assinatura."],
  ["Qual a diferença entre o Básico e o Profissional?", "Por R$ 49,90 por mês, o Básico inclui 500 produtos, 1 empresa, 1 pessoa e 10 notas em XML por mês. Por R$ 99,90 por mês, o Profissional inclui 1.000 produtos, 5 empresas, 2 pessoas e 1.000 notas por mês. Também aceita ZIP, PDF e planilhas e inclui a gestão de créditos de CBS e IBS."],
  ["Quais planos incluem o simulador da reforma?", "O simulador até 2033 e a comparação de cenários fazem parte dos planos Profissional e Contador. A calculadora de preço desta página continua disponível sem cadastro."],
  ["Posso consultar se o fornecedor pagou o imposto?", "Você pode verificar se o crédito da compra foi liberado, está pendente ou já foi utilizado. Uma pendência não prova falta de pagamento, e a consulta não emite comprovante de quitação do fornecedor."],
  ["A consulta de CBS e IBS é automática?", /* @__PURE__ */ jsxs(Fragment, { children: [
    "Com a conexão habilitada e autorizada pela empresa, o sistema consulta a CBS na Receita Federal. Para o IBS, informe o saldo do portal do Comitê Gestor. ",
    /* @__PURE__ */ jsx("a", { href: "/blog/creditos-cbs-por-nota/", children: "Veja a conferência por nota." })
  ] })],
  ["Qual plano permite importar XML?", "Todos os planos aceitam notas de compra em XML. O Básico permite até 10 notas por mês e o Profissional, até 1.000. No Contador, você combina o volume com a equipe."],
  ["Lê nota de serviço?", "Ainda não há leitura automática de nota de serviço. Nos planos com gestão de créditos, você pode cadastrar manualmente os créditos de serviços e fretes, quando aplicáveis."],
  ["O que é um SaaS para reforma tributária?", "SaaS significa software como serviço. Você acessa o sistema pela internet para acompanhar o efeito dos novos tributos no custo das compras e no preço de venda."],
  ["Posso usar o plano em várias empresas?", /* @__PURE__ */ jsxs(Fragment, { children: [
    "A assinatura vale para as empresas em que você é proprietário. O Básico inclui 1 empresa e 1 pessoa. O Profissional inclui 5 empresas e 2 pessoas. Para combinar outros limites, ",
    /* @__PURE__ */ jsx("a", { href: "#plano-contador", children: "consulte o plano Contador" }),
    "."
  ] })],
  ["Como cancelo?", "Abra a tela Assinatura e solicite o cancelamento. O acesso continua até o fim do período pago."]
];
function FAQ() {
  return /* @__PURE__ */ jsx("section", { className: "mist", id: "duvidas", children: /* @__PURE__ */ jsxs("div", { className: "wrap section faq grid lg:grid-cols-[.8fr_1.2fr] gap-10", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("span", { className: "eyeline", children: "Dúvidas" }),
      /* @__PURE__ */ jsxs("h2", { children: [
        "Perguntas ",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("em", { children: "frequentes." })
      ] }),
      /* @__PURE__ */ jsxs("a", { className: "more", href: "/blog/", children: [
        "Visitar o blog ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 18 })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { children: questions.map(([q, a], i) => /* @__PURE__ */ jsxs("details", { id: i === 1 ? "cbs-ibs" : void 0, children: [
      /* @__PURE__ */ jsxs("summary", { children: [
        q,
        /* @__PURE__ */ jsx(Plus, { size: 21 })
      ] }),
      /* @__PURE__ */ jsx("p", { children: a })
    ] }, q)) })
  ] }) });
}
function Home() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(Problem, {}),
    /* @__PURE__ */ jsx(CalculatorSection, {}),
    /* @__PURE__ */ jsx(Steps, {}),
    /* @__PURE__ */ jsx(Features, {}),
    /* @__PURE__ */ jsx(Regimes, {}),
    /* @__PURE__ */ jsx(Calendar, {}),
    /* @__PURE__ */ jsx(Offices, {}),
    /* @__PURE__ */ jsx(Plans, {}),
    /* @__PURE__ */ jsx(FAQ, {}),
    /* @__PURE__ */ jsx("section", { className: "end", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("h2", { children: [
        "Veja quanto cobrar hoje e em 2027 a partir da sua ",
        /* @__PURE__ */ jsx("em", { children: "nota de compra." })
      ] }),
      /* @__PURE__ */ jsx(CTA, { position: "final", label: "Testar com meu XML" })
    ] }) })
  ] });
}
function Blog() {
  return /* @__PURE__ */ jsxs("section", { className: "wrap section blog", children: [
    /* @__PURE__ */ jsx("span", { className: "eyeline", children: "Blog" }),
    /* @__PURE__ */ jsxs("h1", { children: [
      "Reforma tributária e ",
      /* @__PURE__ */ jsx("em", { children: "preço de venda." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-6 mt-12", children: Object.entries(pages).filter(([, page]) => page.type === "BlogPosting").map(([path, { title, description }], i) => /* @__PURE__ */ jsxs("a", { href: path, children: [
      /* @__PURE__ */ jsx("div", { className: "cover", children: i === 0 ? /* @__PURE__ */ jsx(Calculator, {}) : /* @__PURE__ */ jsx(ReceiptText, {}) }),
      /* @__PURE__ */ jsx("h2", { children: title }),
      /* @__PURE__ */ jsx("p", { children: description }),
      /* @__PURE__ */ jsxs("span", { className: "more", children: [
        "Ler guia ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 18 })
      ] })
    ] }, path)) })
  ] });
}
function Article({ path }) {
  const article = pages[path];
  if (!article) return /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
    /* @__PURE__ */ jsx("h1", { children: "Página não encontrada" }),
    /* @__PURE__ */ jsx("a", { className: "more", href: "/", children: "Voltar ao início" })
  ] });
  const post = article.type === "BlogPosting";
  return /* @__PURE__ */ jsxs("article", { className: "wrap section article", children: [
    /* @__PURE__ */ jsx("a", { className: "eyeline", href: post ? "/blog/" : "/", children: post ? "Blog" : "Tributária no Preço" }),
    /* @__PURE__ */ jsx("h1", { children: article.title.split(" | ")[0] }),
    /* @__PURE__ */ jsx("div", { dangerouslySetInnerHTML: { __html: article.article } }),
    post && /* @__PURE__ */ jsxs("a", { className: "cta", href: "/#calculadora", children: [
      "Calcular meu preço ",
      /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
    ] })
  ] });
}
function App({ path }) {
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(Shell, { path, children: path === "/" ? /* @__PURE__ */ jsx(Home, {}) : path === "/blog/" ? /* @__PURE__ */ jsx(Blog, {}) : /* @__PURE__ */ jsx(Article, { path }) }) });
}
const site = "https://www.tributarianopreco.com.br";
const name = "Tributária no Preço";
const org = {
  "@type": "Organization",
  "@id": site + "/#empresa",
  name: "Richard Santos Sistemas e Tecnologia LTDA",
  logo: site + "/avatar.webp",
  url: site + "/",
  taxID: "64.982.166/0001-33",
  areaServed: "BR"
};
const publisher = { "@id": org["@id"] };
const web = { "@type": "WebSite", "@id": site + "/#site", url: site + "/", name, publisher, inLanguage: "pt-BR" };
const product = {
  "@type": "SoftwareApplication",
  name,
  url: site + "/",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  provider: publisher,
  inLanguage: "pt-BR",
  description: pages["/"].description,
  featureList: ["Formação do preço de venda", "Importação de NF-e em XML, ZIP e PDF", "Gestão de créditos de CBS e IBS por fornecedor", "Conferência mensal com o Fisco", "Importação de planilhas Excel e CSV", "Comparação de cenários", "Comparação de custos hoje e em 2027", "Simulador da reforma tributária até 2033"],
  offers: plans.filter((plan) => plan.cents !== null).map((plan) => ({
    "@type": "Offer",
    name: "Plano " + plan.name,
    price: (plan.cents / 100).toFixed(2),
    priceCurrency: "BRL",
    url: site + "/#plano-" + plan.id,
    description: [plan.summary, plan.capacity.join(", ") + ".", plan.features.join(". ") + "."].join(" "),
    priceSpecification: { "@type": "UnitPriceSpecification", price: (plan.cents / 100).toFixed(2), priceCurrency: "BRL", unitText: "mês", billingDuration: "P1M" }
  }))
};
function renderAll(template) {
  return Object.entries(pages).map(([path, { title, description, type }]) => {
    const url = site + path;
    const image = site + "/compartilhar.webp";
    const post = type === "BlogPosting";
    const graph = [org, web, {
      "@type": type,
      url,
      name: title,
      description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": web["@id"] },
      ...post ? { headline: title, image, author: publisher, publisher } : {}
    }];
    if (path === "/") graph.push(product);
    const robots = ["/termos/", "/privacidade/"].includes(path) ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1";
    const head = [
      "<title>" + title + "</title>",
      '<meta name="description" content="' + description + '">',
      '<link rel="canonical" href="' + url + '">',
      '<meta name="robots" content="' + robots + '">',
      '<meta name="twitter:card" content="summary_large_image">',
      ...Object.entries({ title, description, url, image, "image:type": "image/webp", "image:alt": name + " • Seu preço de 2027 não pode ser um chute.", "image:width": 1200, "image:height": 630, site_name: name, type: post ? "article" : "website", locale: "pt_BR" }).map(([key, value]) => '<meta property="og:' + key + '" content="' + value + '">'),
      '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) + "<\/script>"
    ].join("\n");
    const body = renderToString(/* @__PURE__ */ jsx(App, { path }));
    return { path, html: template.replace(/<title>.*?<\/title>/, () => head).replace('<div id="root"></div>', () => '<div id="root">' + body + "</div>") };
  });
}
export {
  renderAll
};
