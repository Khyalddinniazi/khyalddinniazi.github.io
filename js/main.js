(() => {
  "use strict";
  const P = PORTFOLIO; // defined in js/data.js
  const $ = (s, r = document) => r.querySelector(s);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (href, text, cls = "") =>
    href ? `<a ${cls ? `class="${cls}" ` : ""}href="${esc(href)}" target="_blank" rel="noopener noreferrer">${text}</a>` : "";
  const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const out = (html, cls = "") => {
    const d = document.createElement("div");
    d.className = `ln out ${cls}`.trim();
    d.innerHTML = html;
    return d;
  };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  const host = P.handle || "portfolio";
  const ps1 = (path = "~") =>
    `<span class="ps1"><span class="u">guest@${esc(host)}</span>:<span class="p">${esc(path)}</span>$</span>`;

  /* ---------- sections (shown as `ls` output) ---------- */
  const SECTIONS = [
    { cmd: "projects",     name: "projects/",  kind: "dir",  ic: "{}", echo: "ls projects/",        path: "~/projects" },
    { cmd: "resume",       name: "resume.pdf", kind: "file", ic: "≡",  echo: "xdg-open resume.pdf", path: "~" },
    { cmd: "certificates", name: "certs/",     kind: "dir",  ic: "✦",  echo: "ls certs/",           path: "~/certs" },
    { cmd: "education",    name: "education/", kind: "dir",  ic: "◆",  echo: "tree education/",     path: "~/education" },
    { cmd: "contact",      name: "contact.sh", kind: "exec", ic: "@",  echo: "./contact.sh",        path: "~" },
  ];

  const render = {
    projects() {
      return [
        out(`total ${P.projects.length}`, "muted"),
        ...P.projects.map((p) =>
          out(
            `<div class="proj-name">${esc(p.name)}/</div>
             <p>${esc(p.description)}</p>
             <div class="stack"><span class="k">stack</span>${(p.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
             ${p.github ? `<div class="gh"><span class="k">github</span>${ext(p.github, `${esc(bare(p.github))} ↗`)}</div>` : ""}
             ${p.demo ? `<div class="gh"><span class="k">demo</span>${ext(p.demo, `${esc(bare(p.demo))} ↗`)}</div>` : ""}`,
            "proj"
          )
        ),
      ];
    },
    resume() {
      const r = P.resume;
      return [
        out(`<div class="btn-row"><a class="dl-btn" href="${esc(r.pdf)}" download>⤓ download resume.pdf</a>${ext(r.pdf, "view ↗", "dl-btn")}</div>`),
        out("# experience", "h"),
        out(
          `<div class="tl">${r.experience
            .map(
              (x) => `<div class="tl-item">
                <div class="tl-head"><span class="tl-title"><b>${esc(x.title)}</b> @ ${esc(x.company)}</span><span class="muted">${esc(x.period)}</span></div>
                ${x.points?.length ? `<ul>${x.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
              </div>`
            )
            .join("")}</div>`
        ),
        ...(r.skills?.length
          ? [
              out("# skills", "h"),
              out(`<dl class="kv">${r.skills.map((g) => `<dt>${esc(g.label)}</dt><dd>${esc(g.items)}</dd>`).join("")}</dl>`),
            ]
          : []),
      ];
    },
    certificates() {
      return [
        out(`total ${P.certificates.length}`, "muted"),
        ...P.certificates.map((c) =>
          out(
            `<span class="ok">[✓]</span>
             <div><div class="cert-name">${esc(c.name)}</div>${c.issuer || c.date ? `<div class="cert-meta">${esc([c.issuer, c.date].filter(Boolean).join(" · "))}</div>` : ""}</div>
             ${c.link ? ext(c.link, "view cert ↗", "view-btn") : ""}`,
            "cert"
          )
        ),
      ];
    },
    education() {
      return [
        out("education/", "proj-name"),
        out(
          `<div class="tl">${P.education
            .map(
              (e) => `<div class="tl-item">
                <div class="tl-head"><span class="tl-title"><b>${esc(e.degree)}</b></span><span class="muted">${esc(e.period)}</span></div>
                <p class="muted">${esc(e.school)}</p>
                ${e.details ? `<p>${esc(e.details)}</p>` : ""}
              </div>`
            )
            .join("")}</div>`
        ),
      ];
    },
    contact() {
      const s = P.socials;
      const rows = [
        s.email && `<dt>email</dt><dd><a href="mailto:${esc(s.email)}">${esc(s.email)}</a><button class="copy-btn" type="button" data-copy="${esc(s.email)}">copy</button></dd>`,
        s.github && `<dt>github</dt><dd>${ext(s.github, esc(bare(s.github)))}</dd>`,
        s.linkedin && `<dt>linkedin</dt><dd>${ext(s.linkedin, esc(bare(s.linkedin)))}</dd>`,
        P.location && `<dt>location</dt><dd>${esc(P.location)}</dd>`,
      ].filter(Boolean);
      return [
        out("Want to work together or just say hi? My inbox is always open.", "ok"),
        out(`<dl class="kv">${rows.join("")}</dl>`),
      ];
    },
  };

  /* ---------- commands ---------- */
  const COMMANDS = {
    help: "show this help",
    ls: "list files",
    projects: "things I've built",
    resume: "experience + download PDF",
    certs: "my certifications",
    education: "where I studied",
    contact: "how to reach me",
    whoami: "short bio",
    theme: "toggle light / dark",
    clear: "clear the screen",
    exit: "close this window",
  };
  const ALIASES = {
    certs: "certificates", cert: "certificates", certificate: "certificates",
    cv: "resume", project: "projects", edu: "education", "contact.sh": "contact",
    "resume.pdf": "resume", "?": "help", cls: "clear", close: "exit", quit: "exit", q: "exit", "bio.txt": "whoami",
  };
  const VERBS = ["cd", "cat", "ls", "open", "xdg-open", "less", "bash", "sh", "vim", "nano"];
  const completions = [...Object.keys(COMMANDS), "sudo"];

  // "cd projects/", "cat contact.sh", "./contact.sh" → section name
  function resolve(input) {
    const words = input.trim().toLowerCase().split(/\s+/);
    let w = words[0];
    if (VERBS.includes(w) && words[1]) w = words[1];
    w = w.replace(/^(\.\/|~\/)/, "").replace(/\/$/, "");
    return ALIASES[w] || w;
  }

  /* ---------- main screen ---------- */
  document.title = `${P.name} · ~/portfolio`;
  document.querySelectorAll(".ps1-slot").forEach((n) => (n.outerHTML = ps1()));
  $("#avatar").src = P.avatar;
  $("#avatar").alt = P.name;
  $("#name").textContent = P.name;
  const bioEl = $("#bio");
  bioEl.textContent = P.bio;
  // if the bio gets cut off on small screens, clicking it shows the full text
  const markTruncated = () => {
    const cut = bioEl.scrollHeight > bioEl.clientHeight + 2;
    bioEl.classList.toggle("truncated", cut);
    bioEl.title = cut ? "read full bio" : "";
  };

  // fit-to-screen: pick the BIGGEST font size at which the whole main screen
  // still fits inside the padded page (everything is sized in em, so it all scales).
  const mainBody = $(".main-body");
  const stage = $(".stage");
  function fit() {
    const cs = getComputedStyle(stage);
    const availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const fits = () => mainBody.scrollHeight <= mainBody.clientHeight + 1 && mainBody.scrollWidth <= mainBody.clientWidth + 1;
    $("#cmd").placeholder = availW < 520 ? "type 'help'" : "type 'help' or click a file";
    // safety net: if the layout reports no height (odd browser), keep the default size instead of shrinking to nothing
    if (mainBody.clientHeight < 40) { document.body.style.fontSize = ""; return; }
    let lo = 10;
    let hi = Math.min(34, Math.max(14, availW / 20)); // keep lines readable on narrow phones
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      document.body.style.fontSize = `${mid}px`;
      if (fits()) lo = mid; else hi = mid;
    }
    document.body.style.fontSize = `${Math.floor(lo * 4) / 4}px`;
    markTruncated();
  }
  let fitRaf = 0;
  addEventListener("resize", () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fit); });
  document.fonts?.ready.then(fit);
  addEventListener("load", fit);
  bioEl.addEventListener("click", () => bioEl.classList.contains("truncated") && openTerm("cat bio.txt", bioEl));

  const s = P.socials || {};
  const links = [
    s.github && ext(s.github, "github"),
    s.linkedin && ext(s.linkedin, "linkedin"),
    s.email && `<a href="mailto:${esc(s.email)}">email</a>`,
  ].filter(Boolean).join(' <span class="muted">·</span> ');
  const fields = [
    ...(P.info || []).map((i) => [i.label, `${i.status ? '<span class="dot"></span>' : ""}${esc(i.value)}`]),
    links && ["Links", links],
  ].filter(Boolean);
  $("#nfFields").innerHTML = fields.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join("");

  $("#sections").innerHTML = SECTIONS.map(
    (x, i) => `<button type="button" class="${x.kind}" data-cmd="${x.cmd}" title="${x.echo}" style="--i:${i}"><span class="ic" aria-hidden="true">${x.ic}</span><span class="name">${x.name}</span></button>`
  ).join("");
  $("#sections").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cmd]");
    if (b) openTerm(b.dataset.cmd, b);
  });

  // boot-up: each command types itself out, then its output appears (click / any key skips)
  (function boot() {
    if (reducedMotion) return;
    const items = [...document.querySelectorAll(".boot")];
    const show = (n) => { n.classList.remove("hide"); n.classList.add("show"); };
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      items.forEach((n) => {
        show(n);
        const t = n.querySelector(".typed");
        if (t) t.textContent = t.dataset.full;
        n.querySelector(".type-cursor")?.remove();
      });
    };
    items.forEach((n) => n.classList.add("hide"));
    (async () => {
      await sleep(300);
      for (const n of items) {
        if (done) return;
        show(n);
        const isCmd = n.matches("div.ln") && n.querySelector(".ps1");
        if (!isCmd) { await sleep(170); continue; }
        // wrap the command text so it can be typed out
        const txt = [...n.childNodes].filter((c) => c.nodeType === 3).map((c) => c.textContent).join("").trim();
        [...n.childNodes].forEach((c) => c.nodeType === 3 && c.remove());
        const typed = document.createElement("span");
        typed.className = "typed";
        typed.dataset.full = txt;
        const cur = document.createElement("span");
        cur.className = "type-cursor";
        n.append(" ", typed, cur);
        await sleep(260);
        for (let i = 1; i <= txt.length; i++) {
          if (done) return;
          typed.textContent = txt.slice(0, i);
          await sleep(55 + Math.random() * 55);
        }
        await sleep(220);
        cur.remove();
      }
      finish();
    })();
    addEventListener("pointerdown", finish, { once: true });
    addEventListener("keydown", finish, { once: true });
  })();

  /* ---------- theme (dark by default) ---------- */
  const root = document.documentElement;
  root.dataset.theme = store.get("theme") || "dark";
  function toggleTheme() {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    store.set("theme", next);
    return next;
  }
  // click: the new theme spreads out from the button like a light switching on/off
  function toggleThemeAnimated(e) {
    if (!document.startViewTransition || reducedMotion) { toggleTheme(); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(toggleTheme);
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  }
  $("#themeBtn").addEventListener("click", toggleThemeAnimated);

  /* ---------- terminal popup ---------- */
  const backdrop = $("#backdrop");
  const term = $("#term");
  const termBody = $("#termBody");
  const termTitle = $("#termTitle");
  const termCmd = $("#termCmd");
  let lastFocus = null;
  let timers = [];
  let pending = [];

  function finishReveal() {
    timers.forEach(clearTimeout);
    timers = [];
    pending.forEach((n) => { n.classList.remove("hide"); n.classList.add("show"); });
    pending = [];
  }
  function print(nodes, { scrollTop = false } = {}) {
    finishReveal();
    nodes.forEach((n) => termBody.appendChild(n));
    // show the start of the newest output (not the bottom)
    termBody.scrollTop = scrollTop ? 0 : Math.max(0, nodes[0].offsetTop - 12);
    if (reducedMotion) return;
    pending = nodes.slice();
    nodes.forEach((n) => n.classList.add("hide"));
    nodes.forEach((n, i) =>
      timers.push(setTimeout(() => {
        n.classList.remove("hide"); n.classList.add("show");
        pending = pending.filter((p) => p !== n);
      }, i * 65))
    );
  }
  const echo = (cmd, path = "~") => out(`${ps1(path)} ${esc(cmd)}`);

  function lsListing() {
    return out(
      SECTIONS.map((x) => `<button type="button" class="linkbtn" data-run="${x.cmd}" style="color:var(--${x.kind === "dir" ? "blue" : x.kind === "exec" ? "green" : "magenta"})">${x.name}</button>`).join(""),
      "ls-out"
    );
  }

  function exec(raw) {
    const input = raw.trim();
    if (!input) return;
    const cmd = resolve(input);
    const word = input.split(/\s+/)[0];

    if (render[cmd]) {
      const sec = SECTIONS.find((x) => x.cmd === cmd);
      termBody.innerHTML = "";
      termTitle.textContent = `guest@${host}: ${sec.path}`;
      print([echo(sec.echo), ...render[cmd]()], { scrollTop: true });
      return;
    }
    switch (cmd) {
      case "help":
        termTitle.textContent = `guest@${host}: ~`;
        print([
          echo(input),
          out("GNU bash-ish, portfolio edition. Available commands:", "muted"),
          out(`<dl class="kv help-kv">${Object.entries(COMMANDS)
            .map(([k, v]) => `<dt><button type="button" class="linkbtn" data-run="${k}">${k}</button></dt><dd class="muted">${esc(v)}</dd>`)
            .join("")}</dl>`),
          out("tip: ↑/↓ history · Tab autocomplete · Esc closes · try `cd projects`", "muted"),
        ]);
        break;
      case "ls":
        print([echo(input), lsListing()]);
        break;
      case "whoami":
        print([echo(input), out(`<b class="ok">${esc(P.name)}</b>`), out(esc(P.bio))]);
        break;
      case "theme":
        print([echo(input), out(`theme set to <span class="ok">${toggleTheme()}</span>`)]);
        break;
      case "sudo":
        print([echo(input), out("[sudo] password for guest: ********"), out("guest is not in the sudoers file. This incident will be reported. 👀", "err")]);
        break;
      case "clear":
        finishReveal();
        termBody.innerHTML = "";
        break;
      case "exit":
        closeTerm();
        return;
      default:
        print([echo(input), out(`bash: ${esc(word)}: command not found. Type <button type="button" class="linkbtn" data-run="help">help</button>`, "err")]);
    }
  }

  function openTerm(cmd, opener) {
    if (backdrop.hidden) {
      lastFocus = opener || document.activeElement;
      backdrop.hidden = false;
    }
    exec(cmd);
    if (backdrop.hidden) return;
    if (matchMedia("(pointer: coarse)").matches) document.activeElement?.blur?.(); // close phone keyboard
    else termCmd.focus({ preventScroll: true });
    scrollTo(0, 0);
  }
  function closeTerm() {
    finishReveal();
    backdrop.hidden = true;
    term.classList.remove("max");
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  $("#termClose").addEventListener("click", closeTerm);
  $("#termMin").addEventListener("click", closeTerm);
  $("#termMax").addEventListener("click", () => term.classList.toggle("max"));
  backdrop.addEventListener("mousedown", (e) => { if (e.target === backdrop) closeTerm(); });

  termBody.addEventListener("click", (e) => {
    const run = e.target.closest("[data-run]");
    if (run) { exec(run.dataset.run); return; }
    const copy = e.target.closest("[data-copy]");
    if (copy) {
      const done = () => { copy.textContent = "copied!"; setTimeout(() => (copy.textContent = "copy"), 1400); };
      navigator.clipboard?.writeText(copy.dataset.copy).then(done, () => (copy.textContent = "copy failed"));
      return;
    }
    if (pending.length) finishReveal();
  });

  document.addEventListener("keydown", (e) => {
    if (backdrop.hidden) {
      // type anywhere on the main screen → goes to the prompt
      const cmdInput = $("#cmd");
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && document.activeElement !== cmdInput) cmdInput.focus();
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); closeTerm(); return; }
    if (pending.length && e.key !== "Tab") finishReveal();
    if (e.key === "Tab" && e.target !== termCmd) {
      // keep focus inside the dialog
      const f = [...term.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])')].filter((n) => n.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- prompts: history + autocomplete ---------- */
  const history = [];
  function wirePrompt(form, input, onRun, onHint) {
    let idx = 0;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim();
      input.value = "";
      if (!v) return;
      if (history[history.length - 1] !== v) history.push(v);
      idx = history.length;
      onRun(v);
    });
    input.addEventListener("focus", () => (idx = history.length));
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        if (!history.length) return;
        e.preventDefault();
        idx = Math.max(0, idx - 1);
        input.value = history[idx] || "";
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        idx = Math.min(history.length, idx + 1);
        input.value = history[idx] || "";
      } else if (e.key === "Tab") {
        const v = input.value.toLowerCase();
        if (!v.trim()) return; // empty: let Tab move focus
        e.preventDefault();
        const parts = v.split(/\s+/);
        const last = parts.pop();
        const pool = parts.length ? SECTIONS.map((x) => x.name) : completions;
        const matches = pool.filter((c) => c.startsWith(last));
        if (matches.length === 1) input.value = [...parts, matches[0]].join(" ") + (parts.length ? "" : " ");
        else if (matches.length > 1) onHint(matches.join("   "));
      }
    });
  }

  const promptMsg = $("#promptMsg");
  const hint = (msg, isErr = false) => { promptMsg.textContent = msg; promptMsg.classList.toggle("err", isErr); };

  wirePrompt(
    $("#promptForm"),
    $("#cmd"),
    (v) => {
      const cmd = resolve(v);
      hint("");
      if (cmd === "theme") { hint(`theme set to ${toggleTheme()}`); return; }
      if (cmd === "clear" || cmd === "exit") return;
      if (!render[cmd] && !COMMANDS[cmd] && cmd !== "sudo") { hint(`bash: ${v.split(/\s+/)[0]}: command not found (try 'help')`, true); return; }
      openTerm(v, $("#cmd"));
    },
    (m) => hint(m)
  );
  wirePrompt($("#termForm"), termCmd, exec, (m) => print([out(esc(m), "muted")]));

  /* ---------- top bar: clock + live weather ---------- */
  const clockEl = $("#clock");
  const analog = clockEl.querySelector(".analog");
  const digital = clockEl.querySelector(".digital");
  const hands = { h: analog.querySelector(".hour"), m: analog.querySelector(".min"), s: analog.querySelector(".sec") };
  analog.querySelector(".ticks").innerHTML = Array.from({ length: 12 }, (_, i) =>
    `<line x1="12" y1="2.4" x2="12" y2="${i % 3 ? 3.4 : 4.2}" transform="rotate(${i * 30} 12 12)" />`).join("");
  // angles keep growing (never wrap to 0) so the hands never spin backwards at :00
  const d0 = new Date();
  const loadSec = Math.floor(Date.now() / 1000);
  const startOfDaySec = d0.getHours() * 3600 + d0.getMinutes() * 60 + d0.getSeconds();
  function tick() {
    const d = new Date();
    const secs = startOfDaySec + (Math.floor(Date.now() / 1000) - loadSec);
    hands.s.style.transform = `rotate(${secs * 6}deg)`;
    hands.m.style.transform = `rotate(${secs / 10}deg)`;
    hands.h.style.transform = `rotate(${secs / 120}deg)`;
    const parts = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" }).match(/^(\d+:\d+)(:\d+)(.*)$/);
    digital.innerHTML = parts
      ? `<span class="day">${esc(d.toLocaleDateString([], { weekday: "short" }))}</span>${esc(parts[1])}<span class="secs">${esc(parts[2])}</span>${esc(parts[3])}`
      : esc(d.toLocaleTimeString());
    clockEl.title = d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    setTimeout(tick, 1000 - (Date.now() % 1000) + 5); // stay in sync with the real second
  }
  tick();
  requestAnimationFrame(() => requestAnimationFrame(() => analog.classList.remove("no-anim")));

  // WMO weather codes → [day icon, night icon, label]
  function wmo(code) {
    if (code === 0) return ["☀️", "🌙", "Clear"];
    if (code === 1) return ["🌤️", "🌙", "Mostly clear"];
    if (code === 2) return ["⛅", "☁️", "Partly cloudy"];
    if (code === 3) return ["☁️", "☁️", "Cloudy"];
    if (code === 45 || code === 48) return ["🌫️", "🌫️", "Fog"];
    if (code >= 51 && code <= 57) return ["🌦️", "🌧️", "Drizzle"];
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return ["🌧️", "🌧️", "Rain"];
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ["❄️", "❄️", "Snow"];
    if (code >= 95) return ["⛈️", "⛈️", "Thunderstorm"];
    return ["🌡️", "🌡️", "Weather"];
  }
  const weatherEl = $("#weather");
  async function loadWeather() {
    const W = P.weather;
    if (!W) return;
    const unit = W.unit === "celsius" ? "celsius" : "fahrenheit";
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(W.latitude)}&longitude=${encodeURIComponent(W.longitude)}&current=temperature_2m,weather_code,is_day&temperature_unit=${unit}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(res.status);
      const c = (await res.json()).current;
      const [dayIcon, nightIcon, label] = wmo(c.weather_code);
      const temp = `${Math.round(c.temperature_2m)}°${unit === "celsius" ? "C" : "F"}`;
      weatherEl.innerHTML = `<span class="wicon">${c.is_day ? dayIcon : nightIcon}</span>${esc(temp)}`;
      weatherEl.title = `${label}, ${temp} (live)`;
      weatherEl.hidden = false;
    } catch {
      /* offline or API down: just leave the weather hidden */
    }
  }
  loadWeather();
  setInterval(loadWeather, 15 * 60 * 1000);

  /* ---------- phones: keep the popup inside the visible area when the keyboard opens ---------- */
  if (window.visualViewport) {
    const vv = window.visualViewport;
    const sync = () => {
      root.style.setProperty("--vvh", `${vv.height}px`);
      backdrop.style.top = `${vv.offsetTop}px`;
    };
    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    sync();
  }

  fit();

  /* ---------- deep links: yoursite.com/#projects ---------- */
  const fromHash = () => {
    const cmd = resolve(decodeURIComponent(location.hash.slice(1)) || "-");
    if (render[cmd]) openTerm(cmd);
  };
  fromHash();
  addEventListener("hashchange", fromHash);
})();
