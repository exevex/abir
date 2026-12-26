/* ==========================================================================
   Guidance Foundation — Core Interactivity (v2)
   Theme, Scroll Progress, Desktop Mega-Nav, Mobile Drawer & Tab Bar,
   Touch-Swipe Hero Stage, Search, Counters, Lightbox & Mailto Forms.
   ========================================================================== */
(function () {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rootPrefix = document.body.dataset.root || "./";
  const OFFICE_EMAIL = "office.guidancefoundation@gmail.com";

  root.classList.add("js-ready");

  // Prevent accidental pinch-zoom on Safari/WebKit during mobile scrolling
  document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });
  document.addEventListener("gesturechange", (e) => e.preventDefault(), { passive: false });

  /* ------------------------------------------------------------------------
     1. THEME (Light / Dark)
  ------------------------------------------------------------------------ */
  const THEME_KEY = "gf_theme";
  const getPreferredTheme = () => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
      const sun = btn.querySelector(".icon-sun");
      const moon = btn.querySelector(".icon-moon");
      if (sun && moon) {
        sun.style.display = isDark ? "inline-block" : "none";
        moon.style.display = isDark ? "none" : "inline-block";
      }
    });
  };

  applyTheme(getPreferredTheme());

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  /* ------------------------------------------------------------------------
     2. STICKY HEADER, SCROLL PROGRESS BAR & BACK TO TOP
  ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const backToTop = document.getElementById("backToTop");
  const progressBar = document.getElementById("scrollProgressBar");

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 14);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 380);
    if (progressBar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     3. DESKTOP MEGA-DROPDOWNS
  ------------------------------------------------------------------------ */
  const navItems = document.querySelectorAll(".nav-item[data-dropdown]");
  const closeAllDropdowns = (except) => {
    navItems.forEach((item) => {
      if (item !== except) {
        item.classList.remove("is-open");
        const trig = item.querySelector(".nav-trigger");
        if (trig) trig.setAttribute("aria-expanded", "false");
      }
    });
  };

  navItems.forEach((item) => {
    const trig = item.querySelector(".nav-trigger");
    if (!trig) return;
    trig.addEventListener("click", (e) => {
      e.preventDefault();
      const willOpen = !item.classList.contains("is-open");
      closeAllDropdowns(item);
      item.classList.toggle("is-open", willOpen);
      trig.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item[data-dropdown]")) {
      closeAllDropdowns();
    }
  });

  /* ------------------------------------------------------------------------
     4. MOBILE DRAWER (Opened by top bar button OR bottom tab bar Menu button)
  ------------------------------------------------------------------------ */
  const drawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");

  const setDrawer = (open) => {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    document.querySelectorAll("[data-open-drawer]").forEach((b) => {
      b.setAttribute("aria-expanded", String(open));
    });
    if (open && closeDrawerBtn) closeDrawerBtn.focus();
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-drawer]")) {
      setDrawer(true);
    }
  });
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));

  /* ------------------------------------------------------------------------
     5. MODALS & CLIENT-SIDE SITE SEARCH
  ------------------------------------------------------------------------ */
  const searchModal = document.getElementById("searchModal");
  const searchInput = document.getElementById("siteSearchInput");
  const searchResults = document.getElementById("siteSearchResults");
  const searchCount = document.getElementById("siteSearchCount");

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  const renderSearch = (query) => {
    if (!searchResults || !window.GF_SEARCH_INDEX) return;
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const items = window.GF_SEARCH_INDEX.filter((item) => {
      if (!terms.length) return true;
      const hay = `${item.title} ${item.type} ${item.desc} ${item.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });

    if (searchCount) {
      searchCount.textContent = q
        ? `${items.length} result${items.length === 1 ? "" : "s"} for "${query.trim()}"`
        : `Showing all ${items.length} indexed pages & documents`;
    }

    if (!items.length) {
      searchResults.innerHTML = `<div class="callout callout--info"><div><strong>No matching pages or documents found.</strong><p>Try keywords like <em>admission</em>, <em>syllabus</em>, <em>fees</em>, <em>CBSE</em>, <em>hostel</em>, or <em>contact</em>.</p></div></div>`;
      return;
    }

    searchResults.innerHTML = items
      .map(
        (item) => `
      <a class="search-hit" href="${rootPrefix}${item.path}" ${item.type === "PDF" ? 'target="_blank" rel="noopener"' : ""}>
        <div class="search-hit__top">
          <span class="search-hit__title">${escapeHtml(item.title)}</span>
          <span class="search-hit__type">${escapeHtml(item.type)}</span>
        </div>
        <div class="search-hit__desc">${escapeHtml(item.desc)}</div>
      </a>`
      )
      .join("");
  };

  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-search]")) {
      setDrawer(false);
      openModal(searchModal);
      renderSearch(searchInput ? searchInput.value : "");
      if (searchInput) setTimeout(() => searchInput.focus(), 40);
    }
    if (e.target.closest("[data-open-enquiry]")) {
      setDrawer(false);
      const enq = document.getElementById("enquiryModal");
      openModal(enq);
      const firstInput = enq && enq.querySelector("input");
      if (firstInput) setTimeout(() => firstInput.focus(), 40);
    }
    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) closeModal(closeBtn.closest(".modal"));
    if (e.target.classList && e.target.classList.contains("modal")) closeModal(e.target);
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => renderSearch(searchInput.value));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDropdowns();
      setDrawer(false);
      document.querySelectorAll(".modal.is-open").forEach(closeModal);
    }
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) {
      e.preventDefault();
      openModal(searchModal);
      renderSearch(searchInput ? searchInput.value : "");
      if (searchInput) setTimeout(() => searchInput.focus(), 40);
    }
  });

  /* ------------------------------------------------------------------------
     6. SCROLL REVEALS & VERIFIED FACT COUNTERS
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay");
            if (delay) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-revealed");
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }

  const formatCounter = (val, decimals, useComma, suffix) => {
    const fixed = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
    const formatted = useComma
      ? Number(fixed).toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : fixed;
    return `${formatted}${suffix}`;
  };

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const useComma = el.dataset.comma === "true";
    const suffix = el.dataset.suffix || "";
    if (reducedMotion) {
      el.textContent = formatCounter(target, decimals, useComma, suffix);
      return;
    }
    const startVal = parseFloat(el.dataset.start || "0");
    const duration = 1250;
    const startTime = performance.now();
    const tick = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatCounter(startVal + (target - startVal) * eased, decimals, useComma, suffix);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = formatCounter(target, decimals, useComma, suffix);
    };
    requestAnimationFrame(tick);
  };

  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const cntObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cntObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.28 }
    );
    counters.forEach((el) => cntObs.observe(el));
  } else {
    counters.forEach(animateCounter);
  }

  /* ------------------------------------------------------------------------
     7. HERO SLIDESHOW WITH NEXT/PREV + MOBILE TOUCH SWIPE
  ------------------------------------------------------------------------ */
  const heroStage = document.querySelector("[data-hero-stage]");
  if (heroStage) {
    const slides = Array.from(heroStage.querySelectorAll(".hero-slide"));
    const dots = Array.from(heroStage.querySelectorAll(".hero-dot"));
    const captionEl = heroStage.querySelector(".hero-stage__caption");
    const pauseBtn = heroStage.querySelector("[data-hero-pause]");
    const prevBtn = heroStage.querySelector("[data-hero-prev]");
    const nextBtn = heroStage.querySelector("[data-hero-next]");
    let idx = 0;
    let paused = reducedMotion;
    let timer = null;

    const showSlide = (nextIdx) => {
      idx = (nextIdx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === idx));
      dots.forEach((d, i) => {
        d.classList.toggle("is-active", i === idx);
        d.setAttribute("aria-selected", String(i === idx));
      });
      if (captionEl) captionEl.textContent = slides[idx].dataset.caption || "";
    };

    const startTimer = () => {
      clearInterval(timer);
      if (!paused) timer = setInterval(() => showSlide(idx + 1), 5000);
    };

    dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); startTimer(); }));
    if (prevBtn) prevBtn.addEventListener("click", () => { showSlide(idx - 1); startTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { showSlide(idx + 1); startTimer(); });

    if (pauseBtn) {
      pauseBtn.textContent = paused ? "Play" : "Pause";
      pauseBtn.addEventListener("click", () => {
        paused = !paused;
        pauseBtn.textContent = paused ? "Play" : "Pause";
        pauseBtn.setAttribute("aria-pressed", String(paused));
        startTimer();
      });
    }

    // Touch swipe for mobile view (only when horizontal swipe clearly dominates vertical scroll)
    let touchStartX = 0;
    let touchStartY = 0;
    heroStage.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });
    heroStage.addEventListener("touchend", (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        showSlide(dx < 0 ? idx + 1 : idx - 1);
        startTimer();
      }
    }, { passive: true });

    showSlide(0);
    startTimer();
  }

  /* ------------------------------------------------------------------------
     8. FILTERABLE GRIDS & SYLLABUS FILTER
  ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const buttons = group.querySelectorAll("[data-filter]");
    const container = document.getElementById(group.dataset.filterGroup);
    if (!container) return;
    const items = container.querySelectorAll("[data-category]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.filter;
        buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
        items.forEach((item) => {
          const match = cat === "all" || (item.dataset.category || "").split(",").includes(cat);
          item.style.display = match ? "" : "none";
        });
      });
    });
  });

  const syllabusFilter = document.getElementById("syllabusFilter");
  if (syllabusFilter) {
    const rows = document.querySelectorAll("#syllabusTable tbody tr");
    syllabusFilter.addEventListener("input", () => {
      const q = syllabusFilter.value.trim().toLowerCase();
      rows.forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. LIGHTBOX & YOUTUBE CLICK-TO-LOAD FACADES
  ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");

  document.addEventListener("click", (e) => {
    const trig = e.target.closest("[data-lightbox-src]");
    if (!trig || !lightbox || !lightboxImg) return;
    lightboxImg.src = trig.dataset.lightboxSrc;
    lightboxImg.alt = trig.dataset.lightboxTitle || "School photograph";
    if (lightboxTitle) lightboxTitle.textContent = trig.dataset.lightboxTitle || "";
    if (lightboxCaption) lightboxCaption.textContent = trig.dataset.lightboxCaption || "";
    openModal(lightbox);
  });

  document.querySelectorAll(".yt-lite[data-yt-id]").forEach((el) => {
    const activate = () => {
      const id = el.dataset.ytId;
      const title = el.dataset.ytTitle || "Guidance Foundation video";
      el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      el.removeAttribute("role");
      el.removeAttribute("tabindex");
    };
    el.addEventListener("click", activate, { once: true });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  /* ------------------------------------------------------------------------
     10. PREFILLED MAILTO FORMS (office.guidancefoundation@gmail.com)
  ------------------------------------------------------------------------ */
  document.querySelectorAll("form[data-mailto-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll(".field").forEach((f) => f.classList.remove("has-error"));

      form.querySelectorAll("[required]").forEach((input) => {
        const field = input.closest(".field");
        const val = input.value.trim();
        let ok = val.length > 0;
        if (ok && input.type === "tel") {
          const digits = val.replace(/\D/g, "");
          ok = digits.length >= 10 && digits.length <= 13;
        }
        if (ok && input.type === "email") {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        }
        if (!ok) {
          valid = false;
          if (field) field.classList.add("has-error");
        }
      });

      if (!valid) {
        const firstErr = form.querySelector(".has-error input, .has-error textarea, .has-error select");
        if (firstErr) firstErr.focus();
        return;
      }

      const kind = form.dataset.mailtoForm || "Website Enquiry";
      const lines = [`Submission Type: ${kind}`, "----------------------------------------"];
      const fd = new FormData(form);
      let senderName = "";

      for (const [key, val] of fd.entries()) {
        if (val instanceof File) {
          if (val.name) lines.push(`Selected Resume File (please attach in email): ${val.name}`);
          continue;
        }
        const cleanVal = String(val).trim();
        if (!cleanVal) continue;
        const label = key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        lines.push(`${label}: ${cleanVal}`);
        if (!senderName && /name/i.test(key)) senderName = cleanVal;
      }

      if (kind.toLowerCase().includes("career")) {
        lines.push("", "Note: Please attach your Resume (PDF/DOC/DOCX) to this email before sending.");
      }
      lines.push("", "Sent via Guidance Foundation Website");

      const subject = senderName ? `[Guidance Foundation] ${kind} — ${senderName}` : `[Guidance Foundation] ${kind}`;
      const body = lines.join("\n");
      const mailtoUrl = `mailto:${OFFICE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;

      const fallback = form.querySelector(".mail-fallback");
      if (fallback) {
        fallback.classList.add("is-visible");
        const openLink = fallback.querySelector("[data-mailto-again]");
        if (openLink) openLink.setAttribute("href", mailtoUrl);
        const copyBtn = fallback.querySelector("[data-copy-body]");
        if (copyBtn) {
          copyBtn.onclick = async () => {
            try {
              await navigator.clipboard.writeText(`To: ${OFFICE_EMAIL}\nSubject: ${subject}\n\n${body}`);
              copyBtn.textContent = "Copied!";
              setTimeout(() => (copyBtn.textContent = "Copy Email Text"), 2200);
            } catch (_) {
              copyBtn.textContent = "Select & copy manually";
            }
          };
        }
      }
    });
  });
})();
