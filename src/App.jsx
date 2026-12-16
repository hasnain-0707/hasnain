import { useEffect } from "react";
import Splash from "./components/Splash.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  // Reveal on scroll (with safe fallback: everything shows after 4s max).
  // The .js class on <html> is what lets .reveal start hidden in CSS.
  useEffect(() => {
    document.documentElement.classList.add("js");
    const revealEls = document.querySelectorAll(".reveal");
    const showAll = () =>
      revealEls.forEach((el) => el.classList.add("visible"));

    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
    const safety = setTimeout(showAll, 4000); // never leave content hidden
    return () => {
      observer.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return (
    <>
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
