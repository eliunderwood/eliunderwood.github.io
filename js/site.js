/* ==========================================================================
   Homepage rendering. Content lives in data/*.js; this file only draws it.
   No dependencies, no tracking.
   ========================================================================== */

(function () {
  "use strict";

  const SITE = window.SITE || {};
  const PUBS = window.PUBLICATIONS || [];
  const SHOW_PH = !!SITE.showPlaceholders;
  const PH_RE = /\[\[([^\]]*)\]\]/g;

  /* ---------- helpers ---------- */

  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const hasPh = (s) => typeof s === "string" && /\[\[[^\]]*\]\]/.test(s);

  // Render [[placeholder]] markers: highlighted in demo mode, removed otherwise.
  function ph(s) {
    if (s == null) return "";
    s = String(s);
    if (SHOW_PH) return s.replace(PH_RE, (_, t) => `<span class="ph">${t}</span>`);
    return s.replace(/\s*[,·]?\s*\[\[[^\]]*\]\]/g, "").trim();
  }

  const visible = (item) => SHOW_PH || !item.placeholder;
  const isUrl = (u) => typeof u === "string" && u.trim() !== "";

  function link(name, cls) {
    const url = (SITE.people || {})[name];
    const c = cls ? ` class="${cls}"` : "";
    return isUrl(url) ? `<a${c} href="${esc(url)}">${esc(name)}</a>` : `<span${c}>${esc(name)}</span>`;
  }

  // {Name} tokens in bio text -> links from SITE.people
  const linkTokens = (html) => html.replace(/\{([^}]+)\}/g, (_, n) => link(n));

  const ICONS = {
    email: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.5" y="3" width="13" height="10" rx="1"/><path d="M2 3.8l6 4.7 6-4.7"/></svg>',
    scholar: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 6l7-3.5L15 6 8 9.5z"/><path d="M4 7.6V11c0 1 1.8 2 4 2s4-1 4-2V7.6"/></svg>',
    linkedin: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.6 1H2.4C1.6 1 1 1.6 1 2.4v11.2c0 .8.6 1.4 1.4 1.4h11.2c.8 0 1.4-.6 1.4-1.4V2.4c0-.8-.6-1.4-1.4-1.4zM5.2 13H3.1V6.3h2.1V13zM4.1 5.4a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zM13 13h-2.1V9.7c0-.8 0-1.8-1.1-1.8s-1.3.9-1.3 1.8V13H6.4V6.3h2V7.2c.3-.5 1-1.1 2.1-1.1 2.2 0 2.6 1.5 2.6 3.4V13z"/></svg>',
  };

  const emailAddr = () => (SITE.email && SITE.email.user ? `${SITE.email.user}@${SITE.email.domain}` : null);

  /* ---------- contact ---------- */

  function renderContact() {
    const el = document.getElementById("contact");
    if (!el) return;
    const L = SITE.links || {};
    const items = [
      ["email", "Email", emailAddr() ? `mailto:${emailAddr()}` : null],
      ["scholar", "Google Scholar", L.scholar],
    ];
    el.innerHTML = items
      .map(([k, label, url]) => {
        if (isUrl(url)) return `<li><a href="${esc(url)}">${ICONS[k]}${label}</a></li>`;
        return SHOW_PH ? `<li><span class="pending" title="Link not added yet">${ICONS[k]}${label}</span></li>` : "";
      })
      .join("");
  }

  function renderIntro() {
    const bio = document.getElementById("bio");
    if (bio)
      bio.innerHTML = (SITE.bio || [])
        .map((p) =>
          Array.isArray(p)
            ? `<ul class="bio-list">${p.map((li) => `<li>${linkTokens(li)}</li>`).join("")}</ul>`
            : `<p>${linkTokens(p)}</p>`
        )
        .join("");
  }

  /* ---------- publications ---------- */

  function authorHtml(raw) {
    if (hasPh(raw)) return ph(raw);
    const star = raw.endsWith("*");
    const name = star ? raw.slice(0, -1) : raw;
    const self = (SITE.selfNames || []).includes(name);
    const mark = star ? "<sup>*</sup>" : "";
    if (self) return `<span class="self">${esc(name)}</span>${mark}`;
    return link(name) + mark;
  }

  function thumbHtml(p) {
    const t = p.teaser || {};
    if (t.placeholder || (!t.image && !t.video)) {
      return `<div class="thumb is-placeholder" role="img" aria-label="Figure placeholder">Figure placeholder</div>`;
    }
    const alt = esc(t.alt || "");
    let media;
    if (t.video) {
      media = `<video class="autoplay" muted loop playsinline preload="none" poster="${esc(t.image)}" data-src="${esc(t.video)}" aria-label="${alt}"></video>`;
    } else {
      media = `<img src="${esc(t.image)}" alt="${alt}" loading="lazy" decoding="async" width="640" height="400">`;
    }
    const labels = (t.labels || [])
      .map((l) => {
        const pos = ["left", "right", "top", "bottom"]
          .filter((k) => l[k] != null)
          .map((k) => `${k}:${+l[k]}%`)
          .join(";");
        return `<span class="thumb-label" style="${pos}" aria-hidden="true">${esc(l.text)}</span>`;
      })
      .join("");
    const target = (p.links && (p.links.project || p.links.paper)) || null;
    const inner = media + labels;
    return isUrl(target)
      ? `<a class="thumb" href="${esc(target)}" tabindex="-1" aria-hidden="true">${inner}</a>`
      : `<div class="thumb">${inner}</div>`;
  }

  const LINK_LABELS = [
    ["paper", "Paper"],
    ["project", "Project page"],
    ["code", "Code"],
    ["video", "Video"],
    ["data", "Data"],
    ["slides", "Slides"],
  ];

  function pubLinksHtml(p) {
    const L = p.links || {};
    const out = [];
    for (const [k, label] of LINK_LABELS) {
      if (!(k in L)) continue;
      if (isUrl(L[k])) out.push(`<a href="${esc(L[k])}">${label}</a>`);
      else if (SHOW_PH && k === "paper") out.push(`<span class="pending" title="Link not added yet">${label} <span class="ph">link pending</span></span>`);
    }
    if (p.bibtex) {
      out.push(`<button type="button" class="bib-toggle" aria-expanded="false" aria-controls="bib-${esc(p.id)}">BibTeX</button>`);
    }
    return out.length ? `<p class="pub-links">${out.join("")}</p>` : "";
  }

  function pubHtml(p) {
    const titleTarget = (p.links && (p.links.project || p.links.paper)) || null;
    const title = isUrl(titleTarget) ? `<a href="${esc(titleTarget)}">${ph(p.title)}</a>` : ph(p.title);
    const cls = ["pub", p.featured && "featured", p.compact && "compact"].filter(Boolean).join(" ");
    const bib = p.bibtex
      ? `<div class="bibtex" id="bib-${esc(p.id)}" hidden><pre><code>${esc(p.bibtex)}</code></pre><button type="button" class="copy-btn" data-copy>Copy</button></div>`
      : "";
    return `
      <article class="${cls}" id="pub-${esc(p.id)}">
        ${thumbHtml(p)}
        <div class="pub-body">
          <h3 class="pub-title">${title}</h3>
          <p class="pub-authors">${(p.authors || []).map(authorHtml).join(", ")}</p>
          ${p.venue ? `<p class="pub-venue">${ph(p.venue)}</p>` : ""}
          ${p.note ? `<p class="pub-note">${ph(p.note)}</p>` : ""}
          ${p.description ? `<p class="pub-desc">${ph(p.description)}</p>` : ""}
          ${pubLinksHtml(p)}
          ${bib}
        </div>
      </article>`;
  }

  function renderPubs() {
    const el = document.getElementById("pub-list");
    if (!el) return;
    const items = PUBS.filter(visible);
    el.innerHTML = items.map(pubHtml).join("");
    const anyEqual = items.some((p) => (p.authors || []).some((a) => a.endsWith("*")));
    const aside = document.getElementById("pub-aside");
    if (aside) aside.textContent = anyEqual ? "* Equal contribution" : "";

    el.addEventListener("click", (e) => {
      const tog = e.target.closest(".bib-toggle");
      if (tog) {
        const box = document.getElementById(tog.getAttribute("aria-controls"));
        box.hidden = !box.hidden;
        tog.setAttribute("aria-expanded", String(!box.hidden));
      }
      const copy = e.target.closest("[data-copy]");
      if (copy) copyText(copy.parentElement.querySelector("code").textContent, copy);
    });
  }

  /* ---------- honors (hidden until populated) ---------- */

  function renderHonors() {
    const hs = document.getElementById("honors");
    if (!hs) return;
    const honors = (SITE.honors || []).filter(visible);
    if (!honors.length) return hs.remove();
    hs.hidden = false;
    hs.querySelector("ul").innerHTML = honors
      .map((h) => `<li><span class="year">${ph(h.year || "")}</span><span>${ph(h.text)}</span></li>`)
      .join("");
  }

  /* ---------- misc ---------- */

  function copyText(text, btn) {
    const done = () => {
      const old = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = old), 1400);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, () => fallback());
    } else fallback();
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (_) {}
      ta.remove();
    }
  }
  window.copyText = copyText;

  // Teaser videos load only near the viewport and play only while visible.
  function setupVideos() {
    const vids = document.querySelectorAll("video.autoplay");
    if (!vids.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return; // poster only
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target;
          if (e.isIntersecting) {
            if (!v.getAttribute("src")) v.src = v.dataset.src;
            v.play().catch(() => {});
          } else v.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.1 }
    );
    vids.forEach((v) => io.observe(v));
  }

  function demoBanner() {
    if (!SHOW_PH) return;
    const b = document.createElement("div");
    b.className = "demo-banner";
    b.textContent = "Demo preview: highlighted text marks placeholders to replace before publishing.";
    document.body.prepend(b);
  }

  renderIntro();
  renderContact();
  renderPubs();
  renderHonors();
  setupVideos();
  demoBanner();
  const y = document.getElementById("last-updated");
  if (y && SITE.lastUpdated) y.textContent = SITE.lastUpdated;
})();
