// ==========================================================
// Bruce, o gato do portfolio (versão HTML do componente do Framer)
// Para mudar textos, fatos e fotos, edite o objeto CONFIG abaixo.
// ==========================================================
(function () {
  const CONFIG = {
    greeting: "Hi, I'm Bruce. She designs, I supervise. Want the short version?",
    shortVersion: "My mom is Bruna. Seven years in visual design: brands, websites and visual systems for tech products. She works from Brazil, remotely.",
    catFacts: [
      "I'm addicted to Churu. I can stop anytime. I won't.",
      "I have over 35 nicknames. Email my mom for the full list.",
      "I'm 11 with the soul of a 5-year-old, even though I sleep all day.",
      "My mom made me a CD. It lives in her voice memos. Still waiting on the world tour.",
      "I'm religious about my mealtimes. Do not test my faith.",
      "I love drinking water. Almost as much as Churu.",
      "I have arthrosis right now, but I trust the power of medicine.",
      "I approved these pixels personally.",
      "Click me again. I have nowhere to be.",
    ],
    photos: [
      { src: "https://framerusercontent.com/images/DBQsgFIL8Y5nvBush5hCoP3Qg.png?scale-down-to=1024", alt: "Bruce" },
      { src: "https://framerusercontent.com/images/K0IE20UeGnPABweRP0eAY9I51qo.jpg?scale-down-to=1024", alt: "Bruce" },
    ],
    aboutLines: [
      "Now: Brand and web design at an agency",
      "Before: Scale AI, Accenture and EBANX",
      "On the side: Brands for independent food and beverage makers",
      "Based in: Brazil, working remotely",
      "Speaks: Portuguese and English",
      "Off hours: Painting, reading, music, too many photos",
      "Feeds: Me, on schedule",
    ],
    cvLink: "https://drive.google.com/file/d/1wTdVpm94difYWVHPbgas3m0uH3l5ptQ6/view?usp=sharing",
    workLink: "/projects",
    email: "brunamiane@gmail.com",
    catSize: 136,
    walkDistance: 240,
    bubbleWidth: 300,
  };

  const SHEET = "data:image/png;base64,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";
  const AVATAR = "data:image/png;base64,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";

  const FRAME_COUNT = 23;
  const F = { idle: 0, tail: 1, blink: 2, look: 3, talk: 4, wave1: 5, wave2: 6, walk: [7, 8, 9, 10], stand: 11, crouch: 12, lie: 13, breathe: 14, h1: 15, h2: 16, h3: 17, h4: 18 };
  const IDLE = [[F.idle, 1500], [F.blink, 140], [F.idle, 800], [F.tail, 260], [F.idle, 260], [F.tail, 260], [F.idle, 900], [F.look, 700], [F.blink, 140]];
  const WAVE = [[F.wave1, 240], [F.wave2, 240]];
  const TALK = [[F.talk, 200], [F.idle, 200]];
  const LIE_DOWN = [[F.stand, 260], [F.crouch, 260], [F.lie, 400]];
  const GET_UP = [[F.crouch, 240], [F.stand, 240], [F.idle, 300]];
  const BOX_PEEK = [[19, 600], [20, 700], [21, 1500], [22, 140], [21, 1100], [20, 350], [19, 800]];
  const SLEEP = [[F.lie, 700], [F.breathe, 700], [F.lie, 700], [F.breathe, 700], [F.h1, 320], [F.h2, 320], [F.h3, 320], [F.h4, 320], [F.lie, 300]];

  const INK = "#24262B", PAPER = "#FCFCFB", NAVY = "#1D1852", MUSTARD = "#DDAD34";
  const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
  const PIXEL = "'Silkscreen', 'JetBrains Mono', monospace";
  const NAP_KEY = "bruce-napping";

  // estilos e fontes
  const fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Silkscreen&display=swap";
  document.head.appendChild(fonts);
  const css = document.createElement("style");
  css.textContent = `
  .bruce{position:fixed;right:20px;bottom:16px;z-index:1000;transition:transform 280ms steps(4),opacity 120ms steps(2);transform:translateY(24px);opacity:0}
  .bruce.live{transform:none;opacity:1}
  .bruce-inner{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
  .bruce-cat{display:block;padding:0;border:0;background:none;cursor:pointer}
  .bruce-sprite{background-image:url(${SHEET});background-repeat:no-repeat;background-size:${FRAME_COUNT * 100}% 100%;image-rendering:pixelated}
  .bruce-bubble{max-width:calc(100vw - 32px);background:${PAPER};color:${INK};border:2px solid ${INK};box-shadow:5px 5px 0 ${NAVY};padding:6px 6px 16px 16px;display:flex;flex-direction:column;gap:8px;font-family:${MONO};text-align:left}
  .bruce-head{display:flex;align-items:center;justify-content:space-between}
  .bruce-name{font-family:${PIXEL};font-size:14px;line-height:1}
  .bruce-x{width:44px;height:44px;padding:0;border:0;background:none;color:${INK};font:14px ${PIXEL};cursor:pointer}
  .bruce-bubble p{margin:0;padding-right:10px;font-size:14px;line-height:1.5}
  .bruce-bubble figure{margin:0;padding-right:10px;display:flex;flex-direction:column;gap:6px}
  .bruce-bubble figure img{width:100%;aspect-ratio:4/3;object-fit:cover}
  .bruce-bubble figcaption{font-size:12px}
  .bruce-actions{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:4px;align-items:center}
  .bruce-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:2px solid ${INK};border-radius:0;background:${MUSTARD};color:${INK};font:500 13px ${MONO};text-decoration:none;cursor:pointer}
  .bruce-link{display:inline-flex;align-items:center;min-height:44px;padding:0;border:0;background:none;color:${INK};font:500 13px ${MONO};text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;cursor:pointer}
  .bruce-link:hover{color:#C44536;text-decoration-thickness:2px}
  .bruce-link:focus-visible,.bruce-btn:focus-visible{outline:2px solid ${NAVY};outline-offset:2px}
  .bruce-quiet{color:#5A5F6B;margin-left:auto}
  .bruce-more{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:1001;width:580px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);overflow:auto;background:${PAPER};color:${INK};border:2px solid ${INK};box-shadow:7px 7px 0 ${NAVY};font-family:${MONO};text-align:left}
  .bruce-more-head{display:flex;align-items:center;justify-content:space-between;padding-left:16px;background:${MUSTARD};border-bottom:2px solid ${INK}}
  .bruce-more-body{display:flex;flex-wrap:wrap;gap:20px;padding:20px}
  .bruce-more-body>img{display:block;flex:0 0 auto;image-rendering:pixelated}
  .bruce-more-col{flex:1 1 280px;min-width:0;display:flex;flex-direction:column;gap:12px}
  .bruce-more h2{margin:0;font-size:20px;font-weight:500;line-height:1.25}
  .bruce-more .role{margin:2px 0 0;font-size:13px;line-height:1.45}
  .bruce-more dl{margin:0;display:grid;grid-template-columns:96px minmax(0,1fr);gap:6px 10px;font-size:13px;line-height:1.45}
  .bruce-more dt{font-weight:500} .bruce-more dd{margin:0}
  @media (max-width:809px){.bruce{right:10px;bottom:10px}}
  `;
  document.head.appendChild(css);

  const isPhone = window.matchMedia("(max-width: 809px)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = isPhone ? Math.min(CONFIG.catSize, 102) : CONFIG.catSize;

  const readNap = () => { try { return sessionStorage.getItem(NAP_KEY) === "1"; } catch (e) { return false; } };
  const writeNap = (v) => { try { v ? sessionStorage.setItem(NAP_KEY, "1") : sessionStorage.removeItem(NAP_KEY); } catch (e) {} };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  // estrutura
  const root = el("div", "bruce");
  const inner = el("div", "bruce-inner");
  const bubbleSlot = el("div");
  const cat = el("button", "bruce-cat");
  cat.type = "button";
  cat.style.width = cat.style.height = size + "px";
  const sprite = el("div", "bruce-sprite");
  sprite.setAttribute("aria-hidden", "true");
  sprite.style.width = sprite.style.height = size + "px";
  cat.appendChild(sprite);
  inner.append(bubbleSlot, cat);
  root.appendChild(inner);
  document.body.appendChild(root);

  let mode = readNap() ? "nap" : "auto";
  let step = "hello";
  let factIndex = Math.floor(Math.random() * 100);
  let photoIndex = 0;
  let x = 0;
  let lying = false;
  let runId = 0;

  const setFrame = (f) => { sprite.style.backgroundPosition = `${(f / (FRAME_COUNT - 1)) * 100}% 0`; };
  const setFacing = (right) => { sprite.style.transform = right ? "scaleX(-1)" : "none"; };
  const setX = (v) => { x = v; inner.style.transform = `translateX(${v}px)`; };
  const label = () => cat.setAttribute("aria-label", mode === "nap" ? "Wake Bruce the cat" : "Talk to Bruce the cat");

  setFrame(F.idle);
  label();
  setTimeout(() => root.classList.add("live"), reduceMotion ? 0 : 500);

  // animação
  function run() {
    const id = ++runId;
    const alive = () => id === runId;
    if (reduceMotion) { setFrame(mode === "nap" ? F.lie : F.idle); return; }
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const play = async (seq, times = 1) => { for (let n = 0; n < times; n++) for (const [f, ms] of seq) { if (!alive()) return; setFrame(f); await wait(ms); } };
    const hold = async (seq, ms) => { const end = Date.now() + ms; while (alive() && Date.now() < end) await play(seq); };
    const walkTo = async (target) => {
      const stride = Math.max(4, Math.round(size / 17));
      const dir = target < x ? -1 : 1;
      setFacing(dir > 0);
      let i = 0;
      while (alive() && Math.abs(target - x) >= stride) { setFrame(F.walk[i++ % 4]); setX(x + dir * stride); await wait(130); }
      setFacing(false);
    };
    const lieDown = async () => { await play(LIE_DOWN); lying = true; };
    const getUp = async () => { await play(GET_UP); lying = false; };
    const routine = async () => {
      const canWalk = !isPhone;
      const reach = Math.min(CONFIG.walkDistance, Math.max(0, window.innerWidth - size - 60));
      let away = false;
      if (lying) await getUp();
      while (alive()) {
        await play(WAVE, 5);
        await hold(IDLE, 3500);
        await play(BOX_PEEK);
        setFrame(F.idle);
        await wait(400);
        if (canWalk) { away = !away; await walkTo(away ? -reach : 0); if (!alive()) return; setFrame(F.idle); await wait(900); }
        await lieDown();
        await hold(SLEEP, 9000);
        await getUp();
      }
    };
    const talking = async () => { lying = false; setFacing(false); await hold(TALK, 1600); while (alive()) await play(IDLE); };
    const napping = async () => { if (!lying) await lieDown(); while (alive()) await play(SLEEP); };
    if (mode === "auto") routine(); else if (mode === "bubble") talking(); else napping();
  }

  // balão
  function button(text, onClick, primary) {
    const b = el("button", primary ? "bruce-btn" : "bruce-link", text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  function link(text, href, primary, newTab) {
    const a = el("a", primary ? "bruce-btn" : "bruce-link", text);
    a.href = href;
    if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  function renderBubble() {
    bubbleSlot.innerHTML = "";
    if (mode !== "bubble" || step === "more") return;
    const b = el("div", "bruce-bubble");
    b.setAttribute("role", "status");
    b.style.width = CONFIG.bubbleWidth + "px";
    const head = el("div", "bruce-head");
    head.append(el("span", "bruce-name", step === "short" ? "Bruce, on my mom" : "Bruce"));
    const x = el("button", "bruce-x", "x");
    x.type = "button"; x.setAttribute("aria-label", "Close");
    x.addEventListener("click", close);
    head.append(x);
    b.append(head);
    const facts = CONFIG.catFacts;
    const fact = facts[factIndex % facts.length];
    if (step === "photos") {
      const p = CONFIG.photos[photoIndex % CONFIG.photos.length];
      const fig = el("figure");
      const img = el("img"); img.src = p.src; img.alt = p.alt || "Bruce";
      fig.append(img, el("figcaption", null, `Photo ${(photoIndex % CONFIG.photos.length) + 1} of ${CONFIG.photos.length}`));
      b.append(fig);
    } else {
      b.append(el("p", null, step === "hello" ? CONFIG.greeting : step === "short" ? CONFIG.shortVersion : fact));
    }
    const actions = el("div", "bruce-actions");
    if (step === "hello") actions.append(button("Yes, please", () => { step = "short"; renderBubble(); }, true));
    if (step === "fact" && /email/i.test(fact)) actions.append(link("Email my mom", "mailto:" + CONFIG.email, true));
    if (step === "hello" || step === "fact") actions.append(button("Photos of me", () => { step = "photos"; renderBubble(); }));
    if (step === "photos" && CONFIG.photos.length > 1) actions.append(button("Next photo", () => { photoIndex++; renderBubble(); }, true));
    if (step === "short") {
      actions.append(link("See the work", CONFIG.workLink, true));
      actions.append(button("Tell me more", () => { step = "more"; renderBubble(); renderMore(); }));
      actions.append(link("Email Bruna", "mailto:" + CONFIG.email));
    }
    const napBtn = button("Nap time", nap);
    napBtn.classList.add("bruce-quiet");
    actions.append(napBtn);
    b.append(actions);
    bubbleSlot.append(b);
  }

  let moreEl = null;
  function onKey(e) { if (e.key === "Escape") close(); }
  function renderMore() {
    if (moreEl) moreEl.remove();
    moreEl = el("div", "bruce-more");
    moreEl.setAttribute("role", "dialog");
    moreEl.setAttribute("aria-label", "About Bruna");
    const head = el("div", "bruce-more-head");
    head.append(el("span", "bruce-name", "About my mom"));
    const x = el("button", "bruce-x", "x");
    x.type = "button"; x.setAttribute("aria-label", "Close");
    x.addEventListener("click", close);
    head.append(x);
    const body = el("div", "bruce-more-body");
    const av = el("img"); av.src = AVATAR; av.width = 216; av.height = 216;
    av.alt = "Pixel portrait of Bruna with curly hair and round glasses";
    const col = el("div", "bruce-more-col");
    const who = el("div");
    who.append(el("h2", null, "Bruna Risério"), el("p", "role", "Senior Visual Designer"));
    const dl = el("dl");
    CONFIG.aboutLines.forEach((line) => {
      const cut = line.indexOf(":");
      dl.append(el("dt", null, cut > 0 ? line.slice(0, cut) : ""), el("dd", null, cut > 0 ? line.slice(cut + 1).trim() : line));
    });
    const actions = el("div", "bruce-actions");
    actions.append(link("See the work", CONFIG.workLink, true), link("CV", CONFIG.cvLink, false, true), link("Email Bruna", "mailto:" + CONFIG.email));
    col.append(who, dl, actions);
    body.append(av, col);
    moreEl.append(head, body);
    document.body.append(moreEl);
    window.addEventListener("keydown", onKey);
    x.focus();
  }

  function setMode(m) { mode = m; label(); renderBubble(); run(); }
  function close() {
    if (moreEl) { moreEl.remove(); moreEl = null; window.removeEventListener("keydown", onKey); }
    setMode("auto");
  }
  function nap() { writeNap(true); setMode("nap"); }
  cat.addEventListener("click", () => {
    writeNap(false);
    if (mode !== "bubble") { step = "hello"; setMode("bubble"); }
    else if (step === "fact") { factIndex = (factIndex + 1) % CONFIG.catFacts.length; renderBubble(); }
    else { step = "fact"; renderBubble(); }
  });

  run();
})();
