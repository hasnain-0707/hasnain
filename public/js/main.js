// Hasnain Tahir — Portfolio
// Lightweight, dependency-free script. Content stays visible if this fails.
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // Splash screen: CSS fades it out on its own; JS just removes the
  // node afterwards so it can never block clicks or scrolling.
  var splash = document.querySelector(".splash");
  if (splash) {
    var removeSplash = function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    };
    splash.addEventListener("animationend", function (event) {
      if (event.animationName === "splash-out") removeSplash();
    });
    setTimeout(removeSplash, 2200); // safety net
  }

  // Dark / light theme toggle (default dark, choice remembered)
  var themeToggle = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function syncThemeButton() {
    var light = document.documentElement.getAttribute("data-theme") === "light";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(light));
      themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    }
    if (themeMeta) themeMeta.setAttribute("content", light ? "#f4f8fc" : "#0b0f19");
  }
  syncThemeButton();
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var light = document.documentElement.getAttribute("data-theme") === "light";
      if (light) {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
      }
      try {
        localStorage.setItem("theme", light ? "dark" : "light");
      } catch (e) { /* storage unavailable: theme still switches */ }
      syncThemeButton();
    });
  }

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  // Reveal on scroll (with safe fallback: everything shows after 1.2s max)
  var revealEls = document.querySelectorAll(".reveal");
  function showAll() {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
    setTimeout(showAll, 4000); // safety net: never leave content hidden
  } else {
    showAll();
  }

  // Highlight current nav link
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // Contact form: honest behaviour — opens the visitor's email app
  // with the message pre-filled. Nothing is fake-submitted.
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      if (!name || !email || !message) {
        if (note) note.textContent = "Please fill in all fields first.";
        return;
      }
      var subject = encodeURIComponent("Portfolio contact from " + name);
      var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
      window.location.href =
        "mailto:hasnanrao50@gmail.com?subject=" + subject + "&body=" + body;
      if (note) {
        note.textContent =
          "Your email app should open with the message ready — just press Send there. " +
          "If it does not open, email me directly at hasnanrao50@gmail.com.";
      }
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
