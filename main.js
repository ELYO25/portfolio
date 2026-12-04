(() => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));

  // Footer year
  $("#year").textContent = String(new Date().getFullYear());

  // Theme (persist)
  const THEME_KEY = "elyo_theme";
  const applyTheme = (theme) => {
    if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
  };
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) applyTheme(savedTheme);

  const toggleTheme = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const next = isLight ? "dark" : "light";
    applyTheme(next === "light" ? "light" : "dark");
    localStorage.setItem(THEME_KEY, next);
  };

  const themeToggle = $("#themeToggle");
  const themeToggleMobile = $("#themeToggleMobile");
  themeToggle?.addEventListener("click", toggleTheme);
  themeToggleMobile?.addEventListener("click", toggleTheme);

  // Mobile menu
  const burger = $("#burger");
  const mobileMenu = $("#mobileMenu");
  const openMenu = () => {
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    burger?.setAttribute("aria-label", "Fermer le menu");
  };
  const closeMenu = () => {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    burger?.setAttribute("aria-label", "Ouvrir le menu");
  };
  burger?.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("open");
    if (isOpen) closeMenu();
    else openMenu();
  });
  $$(".m-link").forEach((a) => a.addEventListener("click", closeMenu));

  // Scroll progress bar
  const bar = $(".scroll-progress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Scroll reveal
  const revealEls = $$(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));

  // Smooth scroll offset for sticky header (optional improvement)
  const header = $(".site-header");
  const headerH = () => (header ? header.getBoundingClientRect().height : 0);

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (ev) => {
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const target = document.getElementById(id.slice(1));
      if (!target) return;

      ev.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerH() - 12;
      window.scrollTo({ top, behavior: "smooth" });
      history.pushState(null, "", id);
    });
  });

  // Back to top
  const toTop = $("#toTop");
  const onScroll = () => {
    if (!toTop) return;
    if (window.scrollY > 600) toTop.classList.add("show");
    else toTop.classList.remove("show");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Typing effect
  const typingEl = $("#typing");
  const phrases = [
    "Je conçois des APIs Spring Boot propres et sécurisées (JWT/RBAC).",
    "Je livre des interfaces Angular nettes, maintenables, rapides.",
    "Je développe du mobile offline-first en Flutter / React Native (SQLite).",
    "Je transforme des besoins métier en produit stable et déployable."
  ];

  const typeSpeed = 26;
  const eraseSpeed = 18;
  const pause = 1100;

  let pIndex = 0;
  let cIndex = 0;
  let isErasing = false;

  function tick() {
    if (!typingEl) return;

    const phrase = phrases[pIndex];
    if (!isErasing) {
      typingEl.textContent = phrase.slice(0, cIndex + 1);
      cIndex++;

      if (cIndex === phrase.length) {
        isErasing = true;
        setTimeout(tick, pause);
        return;
      }
      setTimeout(tick, typeSpeed);
    } else {
      typingEl.textContent = phrase.slice(0, cIndex - 1);
      cIndex--;

      if (cIndex === 0) {
        isErasing = false;
        pIndex = (pIndex + 1) % phrases.length;
        setTimeout(tick, 250);
        return;
      }
      setTimeout(tick, eraseSpeed);
    }
  }
  setTimeout(tick, 450);

  // Contact form -> mailto
  const form = $("#contactForm");
  const copyEmailBtn = $("#copyEmail");
  const EMAIL = "tiavinaelyo123@gmail.com"; // à remplacer

  const safe = (s) => String(s ?? "").trim();
  const encode = (s) => encodeURIComponent(s);

  form?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const fd = new FormData(form);

    const name = safe(fd.get("name"));
    const email = safe(fd.get("email"));
    const subject = safe(fd.get("subject"));
    const message = safe(fd.get("message"));

    const fullSubject = subject ? `[Portfolio] ${subject}` : "[Portfolio] Contact";
    const body =
      `Nom: ${name}\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}\n\n` +
      `— Envoyé depuis le portfolio`;

    const mailto = `mailto:${EMAIL}?subject=${encode(fullSubject)}&body=${encode(body)}`;
    window.location.href = mailto;
  });

  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyEmailBtn.textContent = "Email copié";
      setTimeout(() => (copyEmailBtn.textContent = "Copier l’email"), 1200);
    } catch {
      alert("Copie impossible. Email : " + EMAIL);
    }
  });
})();
