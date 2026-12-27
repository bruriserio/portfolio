// Índice lateral dos posts (Notes): monta a lista a partir dos <h2> do texto
// e marca a seção que está na tela.
(function postToc() {
  const toc = document.querySelector(".post-toc");
  const body = document.querySelector(".post-body");
  if (!toc || !body) return;

  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const heads = [...body.querySelectorAll("h2")];
  if (!heads.length) { toc.remove(); return; }

  const label = document.createElement("p");
  label.className = "post-toc-label";
  label.textContent = "On this page";
  const list = document.createElement("ol");

  const links = heads.map((h) => {
    if (!h.id) h.id = slug(h.textContent);
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
    return a;
  });

  // No celular o índice vira uma lista que abre e fecha.
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = "On this page";
  details.append(summary, list.cloneNode(true));
  toc.append(label, list, details);

  const setActive = (id) => {
    toc.querySelectorAll("a").forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
  };

  // A seção ativa é o último título que já passou de 40% da altura da tela.
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.4;
    let current = heads[0];
    for (const h of heads) { if (h.getBoundingClientRect().top < line) current = h; else break; }
    setActive(current.id);
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
  void links;
})();
