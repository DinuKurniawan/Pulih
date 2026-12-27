/* ============================================================
   Pulih — Interaksi utama (Vanilla JS, ES6+)
   - Tautan WhatsApp dinamis dari assets/js/config.js
   - Sticky navbar, menu mobile, scrollspy
   - Form konsultasi -> WhatsApp
   - Animasi GSAP + ScrollTrigger (hormati prefers-reduced-motion)
   - Pemuatan lazy scene Three.js
   ============================================================ */
(function () {
  "use strict";

  const CONFIG = Object.assign(
    {
      brand: "Pulih",
      waNumber: "6281234567890",
      waDisplay: "0812-3456-7890",
      defaultMessage:
        "Halo Pulih, saya ingin konsultasi gratis mengenai HP saya yang bermasalah. Boleh dibantu estimasi biayanya?",
    },
    window.PULIH_CONFIG || {}
  );

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope) => (scope || document).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

  /* ---------- Util WhatsApp ---------- */
  const waNumber = String(CONFIG.waNumber).replace(/\D/g, "");
  const waUrl = (message) =>
    "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(message || CONFIG.defaultMessage);

  function initWhatsAppLinks() {
    $$("[data-wa]").forEach((link) => {
      const message = (link.getAttribute("data-wa") || "").trim() || CONFIG.defaultMessage;
      link.setAttribute("href", waUrl(message));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
    $$("[data-wa-display]").forEach((el) => {
      el.textContent = CONFIG.waDisplay;
    });
    $$("[data-wa-href]").forEach((link) => {
      link.setAttribute("href", waUrl(link.getAttribute("data-wa-href") || CONFIG.defaultMessage));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
    // Tombol bulat di kartu layanan: buka WhatsApp dengan pesan sesuai layanan.
    $$("[data-consult-service]").forEach((link) => {
      const service = (link.getAttribute("data-consult-service") || "").trim();
      const message =
        "Halo " + CONFIG.brand + ", saya ingin konsultasi mengenai layanan " + service + ". " +
        "HP saya: [tipe HP], keluhannya: [keluhan singkat]. " +
        "Boleh info estimasi biaya dan estimasi waktunya?";
      link.setAttribute("href", waUrl(message));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
  }

  /* ---------- Header: sticky state + mobile menu ---------- */
  function initHeader() {
    const header = $("#site-header");
    const toggle = $("#menu-toggle");
    const menu = $("#mobile-menu");
    if (!header) return;

    const iconMenu = $("#icon-menu");
    const iconClose = $("#icon-close");
    let ticking = false;

    function setActive(id) {
      $$("[data-nav-link]").forEach((link) => {
        const match = link.getAttribute("href") === "#" + id;
        if (match) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY || window.pageYOffset || 0;
        // Ambang 80px: di bawahnya navbar melebar transparan, lewat dari itu menjadi kapsul Dynamic Island.
        header.classList.toggle("is-scrolled", y >= 80);

        // Di dasar halaman, pastikan menu "Kontak" selalu aktif.
        const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 8;
        if (nearBottom && $("#kontak")) setActive("kontak");
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* Menu mobile */
    if (toggle && menu) {
      function setMenu(open) {
        menu.classList.toggle("is-open", open);
        menu.setAttribute("aria-hidden", String(!open));
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
        document.documentElement.classList.toggle("menu-open", open);
        if (iconMenu) iconMenu.classList.toggle("hidden", open);
        if (iconClose) iconClose.classList.toggle("hidden", !open);
      }

      setMenu(false);

      toggle.addEventListener("click", () => {
        setMenu(!menu.classList.contains("is-open"));
      });

      $$("a", menu).forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.classList.contains("is-open")) {
          setMenu(false);
          toggle.focus();
        }
      });

      document.addEventListener("click", (event) => {
        if (!menu.classList.contains("is-open")) return;
        if (!header.contains(event.target)) setMenu(false);
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth >= 1024 && menu.classList.contains("is-open")) setMenu(false);
      });
    }

    /* Scrollspy: sorot menu sesuai section yang sedang dibaca */
    const sections = $$("main section[id], footer[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
      );
      sections.forEach((section) => spy.observe(section));
    }
  }

  /* ---------- Form konsultasi -> WhatsApp ---------- */
  function initConsultForm() {
    const form = $("#consult-form");
    if (!form) return;

    const status = $("#form-status");
    const fallback = $("#form-fallback");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const val = (key) => String(data.get(key) || "").trim();

      const nama = val("nama");
      const whatsapp = val("whatsapp");
      const tipe = val("tipe");
      const kerusakan = val("kerusakan");
      const layanan = val("layanan") || "Datang ke toko";
      const keluhan = val("keluhan");

      const lines = [
        "Halo " + CONFIG.brand + ", saya " + nama + ".",
        "Nomor WA saya: " + whatsapp,
        "Saya ingin konsultasi untuk HP " + tipe + ".",
        "Kendala: " + kerusakan + ".",
        "Preferensi layanan: " + layanan + ".",
      ];
      if (keluhan) lines.push("Catatan: " + keluhan);
      lines.push("Mohon info estimasi biaya dan ketersediaan slot. Terima kasih.");

      const url = waUrl(lines.join("\n"));
      let opened = null;
      try {
        opened = window.open(url, "_blank");
        if (opened) {
          try {
            opened.opener = null;
          } catch (error) {
            /* abaikan */
          }
        }
      } catch (error) {
        opened = null;
      }

      if (status) {
        status.textContent = opened
          ? "Membuka WhatsApp… lanjutkan chat di tab baru."
          : "Pop-up diblokir browser. Klik tombol cadangan di bawah untuk membuka WhatsApp.";
        status.classList.remove("hidden");
      }
      if (fallback) {
        fallback.setAttribute("href", url);
        fallback.hidden = false;
      }
    });
  }

  /* ---------- Animasi GSAP ---------- */
  function initMotion() {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (!gsap) return;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    if (reduceMotion) return;

    try {
      const ctx = gsap.context(() => {
        /* 1. Hero entrance */
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.08,
        });

        heroTl
          .from('[data-hero="eyebrow"]', { y: 14, autoAlpha: 0, duration: 0.55 })
          .from(
            '[data-hero="title"] .title-line',
            { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.09 },
            "-=0.3"
          )
          .from('[data-hero="lead"]', { y: 20, autoAlpha: 0, duration: 0.75 }, "-=0.55")
          .from('[data-hero="cta"]', { y: 18, autoAlpha: 0, duration: 0.65 }, "-=0.5")
          .from('[data-hero="trust"]', { y: 14, autoAlpha: 0, duration: 0.6 }, "-=0.45")
          .from('[data-hero="visual"]', { y: 26, autoAlpha: 0, duration: 1 }, 0.2)
          .from('[data-hero="float"]', { y: 18, autoAlpha: 0, duration: 0.65, stagger: 0.12 }, "-=0.55");

        if (!ScrollTrigger) return;

        /* 2. Reveal elemen saat masuk viewport */
        const revealEls = $$("[data-reveal]");
        if (revealEls.length) {
          gsap.set(revealEls, { y: 26, autoAlpha: 0 });
          ScrollTrigger.batch(revealEls, {
            start: "top 90%",
            once: true,
            interval: 0.08,
            batchMax: 6,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.08,
                overwrite: true,
              }),
          });
        }

        /* 3. Marquee berjalan mulus */
        $$("[data-marquee]").forEach((track) => {
          const duration = parseFloat(track.getAttribute("data-marquee")) || 28;
          gsap.to(track, {
            xPercent: -50,
            ease: "none",
            duration,
            repeat: -1,
          });
        });
      });

      window.addEventListener("load", () => {
        if (ScrollTrigger) ScrollTrigger.refresh();
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (ScrollTrigger) ScrollTrigger.refresh();
        });
      }

      void ctx;
    } catch (error) {
      // Bila animasi gagal, pastikan konten tetap terlihat.
      $$("[data-reveal]").forEach((el) => {
        el.style.opacity = "";
        el.style.visibility = "";
        el.style.transform = "";
      });
      console.warn("[Pulih] Animasi GSAP dilewati:", error);
    }
  }

  /* ---------- Three.js hero (lazy) ---------- */
  function initHero3D() {
    const visual = $("#hero-visual");
    const canvas = $("#hero-canvas");
    if (!visual || !canvas) return;

    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection && connection.saveData) return; // hemat data: tetap tampilkan ilustrasi SVG fallback

    const start = () => {
      try {
        if (window.PulihHero && typeof window.PulihHero.initHeroScene === "function") {
          const ok = window.PulihHero.initHeroScene(canvas);
          if (ok) visual.classList.add("is-ready");
        }
      } catch (error) {
        console.warn("[Pulih] Scene 3D dilewati, memakai ilustrasi fallback.", error);
      }
    };

    const boot = () => {
      if (window.PulihHero) {
        start();
        return;
      }
      const script = document.createElement("script");
      script.src = "assets/js/hero-three.bundle.js";
      script.async = true;
      script.onload = start;
      script.onerror = () => {
        console.warn("[Pulih] Bundle 3D tidak dapat dimuat; memakai ilustrasi fallback.");
      };
      document.head.appendChild(script);
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(boot, { timeout: 1800 });
    } else {
      window.setTimeout(boot, 600);
    }
  }

  /* ---------- Counter kartu statistik: berhitung dari 0 setiap halaman dimuat ---------- */
  function initStatCounters() {
    const stats = $$("[data-stat]");
    if (!stats.length) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const DURATION = 1.8;
    const formatters = new Map();
    const getFormatter = (decimals) => {
      if (!formatters.has(decimals)) {
        formatters.set(
          decimals,
          new Intl.NumberFormat("id-ID", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
        );
      }
      return formatters.get(decimals);
    };

    // Fallback tanpa GSAP: requestAnimationFrame dengan easing cubic-out (setara power2.out).
    const animateWithRaf = (el, target, format, delay) => {
      const startAt = performance.now() + delay * 1000;
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, now - startAt) / (DURATION * 1000));
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = format(target * eased);
        if (t < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };

    stats.forEach((el) => {
      const target = parseFloat(el.getAttribute("data-target"));
      const decimals = Math.max(0, parseInt(el.getAttribute("data-decimals") || "0", 10) || 0);
      if (Number.isNaN(target)) return;

      const formatter = getFormatter(decimals);
      const format = (value) => formatter.format(value);

      if (reduceMotion) {
        el.textContent = format(target);
        return;
      }

      // Nilai awal 0 (atau 0,0 untuk desimal) agar kartu yang menunggu di luar layar tidak menampilkan angka final.
      el.textContent = format(0);

      const run = (delay) => {
        if (!gsap) {
          animateWithRaf(el, target, format, delay);
          return;
        }
        const proxy = { value: 0 };
        gsap.to(proxy, {
          value: target,
          duration: DURATION,
          delay: delay,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = format(proxy.value);
          },
          onComplete: () => {
            el.textContent = format(target);
          },
        });
      };

      const rect = el.getBoundingClientRect();
      const visibleOnLoad = rect.top < window.innerHeight && rect.bottom > 0;

      if (visibleOnLoad) {
        // Sudah terlihat saat halaman dimuat/di-refresh: langsung berhitung tanpa menunggu scroll.
        run(0.25);
        return;
      }

      // Di luar layar awal: ScrollTrigger sekali jalan saat kartu masuk viewport.
      if (gsap && ScrollTrigger) {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => run(0),
        });
        return;
      }

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              io.disconnect();
              run(0);
            });
          },
          { threshold: 0.2 }
        );
        io.observe(el);
        return;
      }

      run(0.25);
    });
  }

  /* ---------- Tahun copyright ---------- */
  function initYear() {
    $$("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initWhatsAppLinks();
    initHeader();
    initConsultForm();
    initMotion();
    initStatCounters();
    initHero3D();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
