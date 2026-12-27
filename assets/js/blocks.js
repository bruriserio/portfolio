// Course builder: demo dos blocos de curso (case Onboarding that converts).
// Arraste um bloco da lateral para a aula, reordene arrastando, remova com ×.
// No celular (sem drag nativo), tocar no bloco adiciona ao fim da aula.
(function courseBuilder() {
  const root = document.querySelector("[data-course-builder]");
  if (!root) return;

  const ICON = {
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M6 10.2l2.6 2.6L14 7.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M7 7l6 6M13 7l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 15L2 22l5-1.3A10 10 0 1 0 12 2z" fill="currentColor"/><path d="M12 7v6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.6" r="1.4" fill="#fff"/></svg>',
    up: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8.5h6.5a3.5 3.5 0 0 1 0 7H9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M5 8.5l3-3M5 8.5l3 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    thumbUp: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 9h3v9H2zM7 18h8.2a2 2 0 0 0 2-1.6l1-5A2 2 0 0 0 16.2 9H12l.7-3.6A1.8 1.8 0 0 0 11 3.3L7 9z" fill="currentColor"/></svg>',
    thumbDown: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2h3v9H2zM7 2h8.2a2 2 0 0 1 2 1.6l1 5a2 2 0 0 1-2 2.4H12l.7 3.6a1.8 1.8 0 0 1-1.7 2.1L7 11z" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  // Conteúdo de exemplo genérico: uma aula sobre escrever bons prompts.
  const BLOCKS = {
    cover: {
      name: "Cover",
      hint: "Opens the module",
      html: () => `
        <div class="cb-cover">
          <span class="shape s1"></span><span class="shape s2"></span><span class="shape s3"></span>
          <span class="kicker">Module 02</span>
          <h4>Writing strong prompts</h4>
          <p>What separates a prompt the model can follow from one it has to guess at.</p>
          <div class="meta"><span>5 lessons</span><span>· 12 min</span><span>· Beginner</span></div>
        </div>`,
    },
    text: {
      name: "Text",
      hint: "Heading and paragraph",
      html: () => `
        <div class="cb-text">
          <span class="kicker">Lesson 01</span>
          <h5>Why the first line matters</h5>
          <p>The model reads your prompt the way a new teammate reads a brief: it takes the first instruction as the most important one. Lead with the task, then add the context it needs to do it well.</p>
        </div>`,
    },
    cards: {
      name: "Card grid",
      hint: "Ideas side by side",
      html: () => `
        <div class="cb-cards">
          ${[
            ["01", "Be specific", "Name the format, the audience and the length you expect."],
            ["02", "Give context", "Share what the model needs to know, not everything you know."],
            ["03", "Show an example", "One good sample beats three paragraphs of rules."],
          ].map(([n, t, d], i) => `
            <div class="cb-card c${i + 1}">
              <div class="cb-card-top">${ICON.chat}<span>${n}</span></div>
              <strong>${t}</strong><p>${d}</p>
            </div>`).join("")}
        </div>`,
    },
    steps: {
      name: "Step-by-step",
      hint: "A workflow to follow",
      html: () => `
        <div class="cb-steps" data-step="0">
          <div class="cb-steps-bar">
            ${["Read", "Draft", "Review"].map((s, i) => `<button type="button" class="cb-step" data-i="${i}">Step ${i + 1}<em>${s}</em>${ICON.arrow}</button>`).join("")}
            <span class="cb-ready">${ICON.check}Ready!</span>
          </div>
          <div class="cb-steps-body">
            <p data-i="0">Open the task and list every hard constraint <b>before</b> you write a word.</p>
            <p data-i="1">Write the prompt in one pass. <b>Clarity first</b>, polish later.</p>
            <p data-i="2">Check it against the constraints. <b>Cut anything the model doesn't need.</b></p>
          </div>
          <div class="cb-steps-foot"><span class="aim">${ICON.check}<b>Aim</b> for one idea per step</span><span class="avoid">${ICON.cross}<b>Avoid</b> skipping the review</span></div>
        </div>`,
    },
    dodont: {
      name: "Do & Don't",
      hint: "Rules at a glance",
      html: () => `
        <div class="cb-dodont">
          <div class="do"><span class="tag">You should</span>
            <p>${ICON.check}<span><b>Highlight</b> strengths and areas to improve</span></p>
            <p>${ICON.check}<span><b>Quote</b> the exact line you are judging</span></p>
          </div>
          <div class="dont"><span class="tag">You shouldn't</span>
            <p>${ICON.cross}<span><b>Rewrite</b> the response for the model</span></p>
            <p>${ICON.cross}<span><b>Grade</b> on taste instead of the rubric</span></p>
          </div>
        </div>`,
    },
    annotated: {
      name: "Annotated example",
      hint: "Good vs. bad, explained",
      html: () => `
        <div class="cb-annotated" data-mode="good">
          <div class="cb-toggle" role="tablist">
            <button type="button" role="tab" data-mode="good" aria-selected="true">${ICON.thumbUp}Good prompt</button>
            <button type="button" role="tab" data-mode="bad" aria-selected="false">${ICON.thumbDown}Bad prompt</button>
          </div>
          <div class="cb-example good">
            <p class="quote">“Write a 120-word product update for busy store owners. Lead with what changed, then one line on why it matters.”</p>
            <dl><dt>Why?</dt><dd>Audience, length and structure are all explicit.</dd><dt>Score</dt><dd><span class="pill high">High</span>Easy to verify, hard to misread.</dd></dl>
          </div>
          <div class="cb-example bad">
            <p class="quote">“Write something about the new update, make it good.”</p>
            <dl><dt>Why?</dt><dd>No audience, no length, and “good” can't be checked.</dd><dt>Score</dt><dd><span class="pill low">Low</span>Every answer is equally right, or equally wrong.</dd></dl>
          </div>
        </div>`,
    },
    code: {
      name: "Code block",
      hint: "Before & after cleanup",
      html: () => `
        <div class="cb-code">
          <div class="cb-code-lines">
            <p class="ok"><code>Agent: calls weather.py --city "Lisbon"</code><span>→ success</span></p>
            <p class="bad"><code>Agent: calls weather.py --city "Lisbon"</code><span>← duplicate</span></p>
            <p class="bad"><code>Agent: calls calendar.py --date tomorow</code><span>← error</span></p>
            <p class="bad"><code>Agent: “Let me try that again.”</code><span>← recovery text</span></p>
            <p class="ok"><code>Agent: calls calendar.py --date tomorrow</code><span>→ success</span></p>
          </div>
          <button type="button" class="cb-clean">After cleanup <span>${ICON.arrow}</span></button>
          <p class="cb-code-note">Only the successful, non-duplicate calls remain.</p>
        </div>`,
    },
    alert: {
      name: "Alert",
      hint: "The one thing not to do",
      html: () => `
        <div class="cb-alert">${ICON.alert}<strong>Don't do this:</strong><p>Pasting answers from another AI tool gets your account <b>flagged and removed from the project</b>.</p></div>`,
    },
  };

  const palette = root.querySelector(".cb-palette");
  const lesson = root.querySelector(".cb-lesson");
  const empty = root.querySelector(".cb-empty");
  const counter = root.querySelector("[data-count]");
  const bar = root.querySelector(".cb-progress i");

  // Paleta
  Object.entries(BLOCKS).forEach(([key, b]) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "cb-chip";
    chip.draggable = true;
    chip.dataset.block = key;
    chip.innerHTML = `<span class="cb-chip-name">${b.name}</span><span class="cb-chip-hint">${b.hint}</span><span class="cb-chip-add" aria-hidden="true">+</span>`;
    chip.setAttribute("aria-label", `Add ${b.name} to the lesson`);
    chip.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/block", key);
      e.dataTransfer.effectAllowed = "copy";
      root.classList.add("is-dragging");
    });
    chip.addEventListener("dragend", () => root.classList.remove("is-dragging"));
    chip.addEventListener("click", () => {
      const el = addBlock(key);
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    palette.appendChild(chip);
  });

  let dragged = null; // bloco já na aula sendo reordenado

  function makeBlock(key) {
    const b = BLOCKS[key];
    const el = document.createElement("section");
    el.className = "cb-block is-new";
    el.dataset.block = key;
    el.draggable = true;
    el.innerHTML = `<header class="cb-block-head"><span class="cb-grip" aria-hidden="true">⋮⋮</span><span>${b.name}</span><button type="button" class="cb-remove" aria-label="Remove ${b.name}">×</button></header>${b.html()}`;
    el.addEventListener("dragstart", (e) => {
      if (e.target !== el) return;
      dragged = el;
      e.dataTransfer.setData("text/move", key);
      e.dataTransfer.effectAllowed = "move";
      requestAnimationFrame(() => el.classList.add("is-moving"));
    });
    el.addEventListener("dragend", () => {
      el.classList.remove("is-moving");
      dragged = null;
      clearMarker();
    });
    el.querySelector(".cb-remove").addEventListener("click", () => {
      el.classList.add("is-leaving");
      setTimeout(() => { el.remove(); update(); }, 220);
    });
    wire(el);
    setTimeout(() => el.classList.remove("is-new"), 450);
    return el;
  }

  function addBlock(key, before) {
    const el = makeBlock(key);
    lesson.insertBefore(el, before || null);
    update();
    return el;
  }

  // Interações internas de cada bloco
  function wire(el) {
    el.querySelectorAll(".cb-step").forEach((btn) => btn.addEventListener("click", () => {
      const s = el.querySelector(".cb-steps");
      const i = +btn.dataset.i;
      s.dataset.step = s.dataset.step == i ? i + 1 : i;
    }));
    el.querySelectorAll(".cb-toggle button").forEach((btn) => btn.addEventListener("click", () => {
      const a = el.querySelector(".cb-annotated");
      a.dataset.mode = btn.dataset.mode;
      a.querySelectorAll(".cb-toggle button").forEach((x) => x.setAttribute("aria-selected", x === btn));
    }));
    const clean = el.querySelector(".cb-clean");
    if (clean) clean.addEventListener("click", () => {
      const c = el.querySelector(".cb-code");
      c.classList.toggle("is-clean");
      clean.firstChild.textContent = c.classList.contains("is-clean") ? "Before cleanup " : "After cleanup ";
    });
  }

  // Marcador de onde o bloco vai cair
  const marker = document.createElement("div");
  marker.className = "cb-marker";
  function clearMarker() { marker.remove(); lesson.classList.remove("is-over"); }
  function afterElement(y) {
    const els = [...lesson.querySelectorAll(".cb-block:not(.is-moving)")];
    return els.find((c) => y < c.getBoundingClientRect().top + c.offsetHeight / 2) || null;
  }

  lesson.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = dragged ? "move" : "copy";
    lesson.classList.add("is-over");
    const next = afterElement(e.clientY);
    lesson.insertBefore(marker, next);
  });
  lesson.addEventListener("dragleave", (e) => {
    if (!lesson.contains(e.relatedTarget)) clearMarker();
  });
  lesson.addEventListener("drop", (e) => {
    e.preventDefault();
    const next = marker.parentNode ? marker.nextElementSibling : null;
    const key = e.dataTransfer.getData("text/block");
    if (dragged) lesson.insertBefore(dragged, marker.parentNode ? marker : next);
    else if (key) addBlock(key, marker.parentNode ? marker : null);
    clearMarker();
    root.classList.remove("is-dragging");
    update();
  });

  function update() {
    const n = lesson.querySelectorAll(".cb-block").length;
    empty.hidden = n > 0;
    counter.textContent = n === 1 ? "1 block" : `${n} blocks`;
    bar.style.width = Math.min(100, (n / 8) * 100) + "%";
  }

  root.querySelector("[data-reset]").addEventListener("click", () => {
    lesson.querySelectorAll(".cb-block").forEach((b) => b.remove());
    START.forEach((k) => addBlock(k));
  });

  const START = ["cover", "text", "cards"];
  START.forEach((k) => addBlock(k));
})();
