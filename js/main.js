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
  $("#winTitle").textContent = `guest@${host}: ~`;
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

  // fit-to-screen: if the main window's content is taller than the screen,
  // shrink the (em-based) UI until everything is visible, so the page never scrolls
  const mainBody = $(".main-body");
  function fit() {
    document.body.style.fontSize = "";
    let fs = parseFloat(getComputedStyle(document.body).fontSize);
    for (let i = 0; i < 24 && mainBody.scrollHeight > mainBody.clientHeight + 1 && fs > 10; i++) {
      fs -= 0.5;
      document.body.style.fontSize = `${fs}px`;
    }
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
    (x) => `<button type="button" class="${x.kind}" data-cmd="${x.cmd}" title="${x.echo}"><span class="ic" aria-hidden="true">${x.ic}</span><span class="name">${x.name}</span></button>`
  ).join("");
  $("#sections").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cmd]");
    if (b) openTerm(b.dataset.cmd, b);
  });

  // boot-up: reveal the main screen line by line
  (function boot() {
    if (reducedMotion) return;
    const items = [...document.querySelectorAll(".boot")];
    items.forEach((n) => n.classList.add("hide"));
    items.forEach((n, i) => setTimeout(() => { n.classList.remove("hide"); n.classList.add("show"); }, 120 + i * 110));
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
  $("#themeBtn").addEventListener("click", toggleTheme);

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
