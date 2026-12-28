// ==========================================================
// Interações do site
// ==========================================================

// 1) Animação de entrada.
// Qualquer elemento com data-appear="x,y,delay" começa invisível e
// deslocado, e aparece quando entra na tela.
//   data-appear="0,10,0.1"  -> sobe 10px, espera 0.1s
//   data-appear="-30,0,0.3" -> vem da esquerda 30px, espera 0.3s
(function appear() {
  const els = document.querySelectorAll("[data-appear]");
  if (!els.length) return;
  els.forEach((el) => {
    const [x = 0, y = 10, delay = 0] = el.dataset.appear.split(",").map(Number);
    el.style.transform = `translate(${x}px, ${y}px)`;
    el.style.transitionDelay = `${delay}s`;
  });
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0 });
  els.forEach((el) => io.observe(el));
})();

// 2) "Hi, I'm Bruna": no hover, o nome troca entre as assinaturas manuscritas a cada 0.9s.
(function handName() {
  const HANDS = [
    "N6rlvPLvdmSCm0yRi8V1p1K4.png",
    "3foa3Oi2iygdrFM0jjlMEWqUbg.png",
    "7I6aCkA5e3VcUYUuelWBFZFn4Q.png",
    "zQNJcjdjeVOStyrP6yLbb3Rmq8E.png",
    "p90XzH5iclUoUlGSVg51mESF5gw.png",
    "8haI4WNyE1iQfnIkurTL882mLlI.png",
    "eErzEhD6b9V2SCpgCE1qSwYqqk.png",
    "vZ8BBtclUCP4Ef2NuKIJsaWtVQY.png",
  ];
  const BASE = "https://framerusercontent.com/images/"; // trocar por /assets/img/logo/ quando baixar as imagens
  const STEP = 900;
  document.querySelectorAll(".hand-name").forEach((el) => {
    const imgs = HANDS.map((f) => {
      const img = document.createElement("img");
      img.src = BASE + f;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      el.appendChild(img);
      return img;
    });
    let i = 0;
    let timer = null;
    const show = () => {
      imgs.forEach((im, k) => im.classList.toggle("on", k === i));
      i = (i + 1) % imgs.length;
    };
    el.addEventListener("mouseenter", () => {
      if (timer) return;
      el.classList.add("cycling");
      i = 0;
      show();
      timer = setInterval(show, STEP);
    });
    el.addEventListener("mouseleave", () => {
      clearInterval(timer);
      timer = null;
      el.classList.remove("cycling");
      imgs.forEach((im) => im.classList.remove("on"));
    });
  });
})();

// Menu do celular: um botão que abre os mesmos links em tela cheia.
(function mobileMenu() {
  const nav = document.querySelector(".site-nav");
  if (!nav) return;
  const root = document.documentElement;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-btn";
  btn.innerHTML = "<i></i><i></i>";
  nav.id = nav.id || "site-nav";
  btn.setAttribute("aria-controls", nav.id);
  const set = (open) => {
    root.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  nav.before(btn);
  root.classList.add("has-menu");
  set(false);
  btn.addEventListener("click", () => set(!root.classList.contains("menu-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
  window.matchMedia("(min-width: 700px)").addEventListener("change", () => set(false));
  window.addEventListener("pageshow", () => set(false));

  const top = () => root.classList.toggle("at-top", window.scrollY < 160);
  top();
  window.addEventListener("scroll", top, { passive: true });
})();

// Visitas: Vercel Web Analytics (sem cookies). Só roda no domínio do site.
(function analytics() {
  if (!/(^|\.)brunariserio\.com$/.test(location.hostname)) return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.appendChild(s);
})();
