import { useEffect, useState } from "react";
import Splash from "./components/Splash.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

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

export default function App() {
  // Scroll animations: IntersectionObserver reveal (once, professional),
  // timeline line fill and light hero parallax. The .js class on <html>
  // is what lets .reveal start hidden in CSS, so no-JS still shows all.
  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = () => document.querySelectorAll(".reveal:not(.visible)");
    const showAll = () =>
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));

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
      var cleanupReveal = () => {
        observer.disconnect();
        mo.disconnect();
        clearInterval(safety);
      };
    }

    // Timeline fill + hero parallax on scroll (rAF-throttled).
    const timeline = document.querySelector(".timeline");
    const hero = document.querySelector(".hero");
    const heroText = document.querySelector(".hero-text");
    const heroPhoto = document.querySelector(".hero-photo");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const p = reduced
          ? 1
          : Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.6 + r.height)));
        timeline.style.setProperty("--tl-progress", p.toFixed(3));
      }
      if (hero && !reduced) {
        const y = window.scrollY;
        const h = hero.offsetHeight || 1;
        if (y < h) {
          const mobile = window.innerWidth <= 720;
          const f = mobile ? 0.45 : 1;
          hero.style.setProperty("--par-orbs", `${(y * 0.16 * f).toFixed(1)}px`);
          hero.style.setProperty("--par-chip", `${(y * 0.2 * f).toFixed(1)}px`);
          if (heroPhoto)
            heroPhoto.style.transform = `translateY(${(y * 0.1 * f).toFixed(1)}px)`;
          if (heroText) {
            heroText.style.transform = `translateY(${(-y * 0.07 * f).toFixed(1)}px)`;
            heroText.style.opacity = String(Math.max(0.15, 1 - (y / h) * 1.15));
          }
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (typeof cleanupReveal === "function") cleanupReveal();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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
    </>
  );
}
