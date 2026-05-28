/* ============================================================
   MUTAB — interactions (vanilla JS, sans dépendance)
   ============================================================ */
(function () {
  "use strict";

  /* -----------------------------------------------------------
     CONFIGURATION — À PERSONNALISER
     Numéro WhatsApp au format international SANS "+", espaces
     ni "00". Exemple Cameroun : 2376XXXXXXXX
  ----------------------------------------------------------- */
  var CONFIG = {
    whatsapp: "237600000000",
    assoName: "MUTAB"
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Liens WhatsApp ---------- */
  function waLink(text) {
    var base = "https://wa.me/" + CONFIG.whatsapp;
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }
  document.querySelectorAll("[data-wa-link]").forEach(function (el) {
    el.setAttribute("href", waLink("Bonjour " + CONFIG.assoName + ", je souhaite des informations sur l'adhésion."));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ---------- Année du pied de page ---------- */
  var anneeEl = document.getElementById("annee");
  if (anneeEl) anneeEl.textContent = new Date().getFullYear();

  /* ---------- En-tête : ombre au défilement ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu-principal");

  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    document.addEventListener("click", function (e) {
      if (menu.classList.contains("open") &&
          !menu.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });
  }

  /* ---------- Animations d'apparition ---------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- Scroll-spy : lien de navigation actif ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = {};
  document.querySelectorAll('.nav__list a[href^="#"]').forEach(function (a) {
    navLinks[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = navLinks[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          Object.keys(navLinks).forEach(function (id) {
            navLinks[id].classList.remove("is-active");
          });
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Formulaire d'adhésion → WhatsApp ---------- */
  var form = document.getElementById("form-adhesion");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var message =
        "*Demande d'adhésion — " + CONFIG.assoName + "*\n\n" +
        "Nom : " + (data.get("nom") || "") + "\n" +
        "Discipline : " + (data.get("discipline") || "") + "\n" +
        "Téléphone : " + (data.get("tel") || "");
      var msg = data.get("message");
      if (msg) message += "\n\nMessage : " + msg;

      window.open(waLink(message), "_blank", "noopener");
    });
  }
})();
