import { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Splash from "./components/Splash.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Feedback from "./components/Feedback.jsx";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));

export default function App() {
  // Scroll animation engine v2:
  // - Lenis buttery smooth scrolling (anchors included, modal locks it)
  // - IntersectionObserver reveals (once, professional)
  // - rAF scrub loop: hero parallax + name letters, giant background
  //   words, About word-by-word brightening, project image zoom,
  //   timeline fill, counters, marquee velocity, footer giant name.
  // The .js class on <html> lets .reveal start hidden in CSS, so
  // no-JS still shows everything. Reduced-motion turns it all off.
  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = () => document.querySelectorAll(".reveal:not(.visible)");
    const showAll = () =>
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));

    /* ---- Lenis smooth scroll ---- */
    let lenis = null;
    if (!reduced) {
      lenis = new Lenis({
        autoRaf: true,
        duration: 1.15,
        smoothWheel: true,
        anchors: true, // scroll-padding-top in CSS handles the header offset
        prevent: (node) =>
          node.classList && node.classList.contains("modal-backdrop"),
      });
      window.__lenis = lenis;
    }

    /* ---- Reveal on scroll ---- */
    let cleanupReveal = null;
    if (reduced || !("IntersectionObserver" in window)) {
      showAll();
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
      );
      const observeNew = () => revealEls().forEach((el) => observer.observe(el));
      observeNew();
      // Project filter re-mounts cards: watch for new .reveal nodes.
      const mo = new MutationObserver(observeNew);
      mo.observe(document.body, { childList: true, subtree: true });
      // Safety: anything already in the viewport must never stay hidden.
      const safety = setInterval(() => {
        revealEls().forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) {
            el.classList.add("visible");
            observer.unobserve(el);
          }
        });
      }, 2500);
      cleanupReveal = () => {
        observer.disconnect();
        mo.disconnect();
        clearInterval(safety);
      };
    }

    /* ---- Modal scroll lock (Lenis stop/start) ---- */
    let modalWasOpen = false;
    const modalWatch = new MutationObserver(() => {
      const open = Boolean(document.querySelector(".modal-backdrop"));
      if (open === modalWasOpen) return;
      modalWasOpen = open;
      if (lenis) {
        if (open) lenis.stop();
        else lenis.start();
      }
    });
    modalWatch.observe(document.body, { childList: true, subtree: true });

    /* ---- Scrub loop ---- */
    const hero = document.querySelector(".hero");
    const heroText = document.querySelector(".hero-text");
    const heroPhoto = document.querySelector(".hero-photo");
    const timeline = document.querySelector(".timeline");
    const scrub = document.querySelector("[data-scrub]");
    const bgWords = [...document.querySelectorAll("[data-bg-word]")];
    const sections = [...document.querySelectorAll(".section")];
    const footerGiant = document.querySelector("[data-footer-giant]");
    const counters = [...document.querySelectorAll("[data-count]")].map((el) => ({
      el,
      target: Number(el.dataset.count) || 0,
      done: false,
      start: 0,
    }));
    const marquee = document.querySelector(".stack-track");
    let marqueeX = 0;
    let lastY = window.scrollY;
    let velocity = 0;

    if (reduced) {
      counters.forEach(({ el, target }) => (el.textContent = String(target)));
      if (timeline) timeline.style.setProperty("--tl-progress", "1");
      if (scrub) scrub.style.setProperty("--scrub-p", "1");
      if (footerGiant) footerGiant.style.setProperty("--foot-p", "1");
    }

    let raf = 0;
    let lastTime = performance.now();
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, now - lastTime) / 16.7;
      lastTime = now;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const mobile = window.innerWidth <= 720;
      const f = mobile ? 0.45 : 1;

      // Scroll velocity (for the marquee reaction), decays smoothly.
      velocity = velocity * 0.92 + (y - lastY) * 0.08;
      lastY = y;

      /* Hero parallax + name letters spreading as you scroll away */
      if (hero) {
        const h = hero.offsetHeight || 1;
        const p = clamp01(y / h);
        hero.style.setProperty("--hero-p", p.toFixed(3));
        if (y < h) {
          hero.style.setProperty("--par-orbs", `${(y * 0.16 * f).toFixed(1)}px`);
          hero.style.setProperty("--par-chip", `${(y * 0.2 * f).toFixed(1)}px`);
          if (heroPhoto)
            heroPhoto.style.transform = `translateY(${(y * 0.1 * f).toFixed(1)}px)`;
          if (heroText) {
            heroText.style.transform = `translateY(${(-y * 0.07 * f).toFixed(1)}px)`;
            heroText.style.opacity = String(Math.max(0.15, 1 - p * 1.15));
          }
        }
      }

      /* Giant background words drift sideways + section glow shifts */
      for (const word of bgWords) {
        const r = word.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const p = clamp01((vh - r.top) / (vh + r.height));
        const dir = word.classList.contains("bg-word-right") ? 1 : -1;
        word.style.setProperty(
          "--bg-x",
          `${((p - 0.5) * 180 * dir * (mobile ? 0.5 : 1)).toFixed(1)}px`
        );
        word.dataset.p = p.toFixed(3);
      }
      for (const section of sections) {
        const r = section.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const p = clamp01((vh - r.top) / (vh + r.height));
        section.style.setProperty("--glow-x", `${(12 + p * 76).toFixed(1)}%`);
      }

      /* About words brighten one by one (scrub) */
      if (scrub) {
        const r = scrub.getBoundingClientRect();
        const p = clamp01((vh * 0.88 - r.top) / (vh * 0.55));
        scrub.style.setProperty("--scrub-p", p.toFixed(3));
        scrub.dataset.p = p.toFixed(3);
      }

      /* Project cards: image zoom/clip + lift as card nears centre.
         Re-queried each frame so filter re-mounts are covered. */
      document.querySelectorAll(".project-card").forEach((card) => {
        const r = card.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const centre = r.top + r.height / 2;
        const p = clamp01(1 - Math.abs(centre - vh / 2) / (vh * 0.75));
        card.style.setProperty("--card-p", p.toFixed(3));
        card.dataset.p = p.toFixed(3);
      });

      /* Timeline fill */
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const p = clamp01((vh - r.top) / (vh * 0.6 + r.height));
        timeline.style.setProperty("--tl-progress", p.toFixed(3));
      }

      /* Counters count up once when they scroll into view */
      for (const counter of counters) {
        if (counter.done) continue;
        const r = counter.el.getBoundingClientRect();
        if (!counter.start && r.top < vh * 0.9 && r.bottom > 0) {
          counter.start = now;
        }
        if (counter.start) {
          const t = clamp01((now - counter.start) / 1400);
          const eased = 1 - Math.pow(1 - t, 3);
          counter.el.textContent = String(Math.round(counter.target * eased));
          if (t >= 1) counter.done = true;
        }
      }

      /* Marquee: steady drift, boosted + steered by scroll velocity */
      if (marquee) {
        const half = marquee.scrollWidth / 2;
        if (half > 0) {
          marqueeX -= (0.55 + Math.max(-6, Math.min(10, velocity * 0.55))) * dt;
          if (marqueeX <= -half) marqueeX += half;
          if (marqueeX > 0) marqueeX -= half;
          marquee.style.transform = `translateX(${marqueeX.toFixed(1)}px)`;
          marquee.dataset.x = marqueeX.toFixed(1);
        }
      }

      /* Footer giant name slides + fills as it enters */
      if (footerGiant) {
        const r = footerGiant.getBoundingClientRect();
        const p = clamp01((vh * 1.05 - r.top) / (vh * 0.4));
        footerGiant.style.setProperty("--foot-p", p.toFixed(3));
        footerGiant.dataset.p = p.toFixed(3);
      }
    };
    if (!reduced) raf = requestAnimationFrame(frame);

    return () => {
      if (cleanupReveal) cleanupReveal();
      modalWatch.disconnect();
      cancelAnimationFrame(raf);
      if (lenis) {
        lenis.destroy();
        delete window.__lenis;
      }
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <Splash />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Services />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Feedback />
    </>
  );
}
