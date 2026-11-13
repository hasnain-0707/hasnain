/**
 * Core Application Logic & Interactions
 * Hasnain Tahir - MERN Stack Developer Portfolio
 * 
 * FEATURES:
 * - Splash Screen Preloader with numerical progress counter (0-100%) and smooth dismissal
 * - Dark & Light Theme State Machine with localStorage persistence & 3D event broadcast
 * - Continuous Marquee Duplicate Generator
 * - Hero Typewriter Roles Rotator
 * - Formspree Contact Form Handler with asynchronous status notifications
 */

document.addEventListener("DOMContentLoaded", () => {
    'use strict';

    /* ==========================================================================
       1. Splash Screen Preloader with Progress Counter
       ========================================================================== */
    const splashScreen = document.querySelector("#splash-screen");
    const splashCounter = document.querySelector("#splash-counter-num");
    const skipBtn = document.querySelector(".splash-skip");
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (splashScreen) {
        let currentPercent = 0;
        let isDismissed = false;

        const dismissSplash = () => {
            if (isDismissed) return;
            isDismissed = true;
            splashScreen.classList.add("is-leaving");
            window.setTimeout(() => {
                if (splashScreen.parentNode) {
                    splashScreen.parentNode.removeChild(splashScreen);
                }
            }, 550);
        };

        if (skipBtn) {
            skipBtn.addEventListener("click", dismissSplash);
        }

        if (isReducedMotion) {
            dismissSplash();
        } else {
            // Smooth numerical counter progression
            const updateCounter = () => {
                if (isDismissed) return;

                // Gradually accelerate progress towards 100%
                const increment = Math.max(1, Math.floor((100 - currentPercent) * 0.12));
                currentPercent += increment;

                if (currentPercent >= 100) {
                    currentPercent = 100;
                    if (splashCounter) splashCounter.textContent = '100';
                    window.setTimeout(dismissSplash, 250);
                } else {
                    if (splashCounter) splashCounter.textContent = String(currentPercent);
                    window.setTimeout(updateCounter, 30);
                }
            };

            // Start counter once page resources start settling
            window.setTimeout(updateCounter, 80);

            // Safety timeout (maximum 2.2 seconds fallback)
            window.setTimeout(dismissSplash, 2200);
        }
    }

    /* ==========================================================================
       2. Marquee Seamless Loop Duplication
       ========================================================================== */
    document.querySelectorAll(".tech-card-grid").forEach((cardGrid) => {
        // Prevent duplicate appending if already run
        if (cardGrid.getAttribute("data-duplicated") === "true") return;

        const cards = Array.from(cardGrid.children);
        const duplicateCards = document.createDocumentFragment();

        cards.forEach((card) => {
            const clone = card.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            duplicateCards.appendChild(clone);
        });

        cardGrid.appendChild(duplicateCards);
        cardGrid.setAttribute("data-duplicated", "true");
    });

    /* ==========================================================================
       3. Typewriter Effect in Hero Section
       ========================================================================== */
    const typewriter = document.querySelector(".typewriter-text");
    const roles = [
        "MERN Stack Developer",
        "Full-Stack Engineer",
        "React & Node.js Specialist",
        "Creative UI/UX Developer"
    ];

    if (typewriter) {
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const typeRole = () => {
            const currentRole = roles[roleIndex];
            typewriter.textContent = isDeleting
                ? currentRole.slice(0, charIndex--)
                : currentRole.slice(0, charIndex++);

            let delay = isDeleting ? 45 : 85;

            if (!isDeleting && charIndex > currentRole.length) {
                isDeleting = true;
                delay = 1500; // Pause at end of word
            } else if (isDeleting && charIndex < 0) {
                isDeleting = false;
                charIndex = 0;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 350; // Pause before typing next word
            }

            window.setTimeout(typeRole, delay);
        };

        typeRole();
    }

    /* ==========================================================================
       4. Dark & Light Theme State Machine
       ========================================================================== */
    const themeToggleBtns = document.querySelectorAll(".theme-toggle");
    const body = document.body;

    // Retrieve saved theme preference or default to dark theme
    const savedTheme = localStorage.getItem("theme");
    const initialDark = savedTheme ? savedTheme === "dark-theme" : true;

    body.classList.remove("dark-theme", "light-theme");
    body.classList.add(initialDark ? "dark-theme" : "light-theme");
    updateThemeIcons(initialDark);

    // Broadcast theme to 3D scene on load
    if (window.Portfolio3D) {
        window.Portfolio3D.setTheme(initialDark);
    }

    themeToggleBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const willBeDark = !body.classList.contains("dark-theme");

            body.classList.remove("dark-theme", "light-theme");
            body.classList.add(willBeDark ? "dark-theme" : "light-theme");
            localStorage.setItem("theme", willBeDark ? "dark-theme" : "light-theme");

            updateThemeIcons(willBeDark);

            // Notify Three.js scene of theme switch
            window.dispatchEvent(new CustomEvent("themeChanged", {
                detail: { isDark: willBeDark }
            }));

            if (window.Portfolio3D) {
                window.Portfolio3D.setTheme(willBeDark);
            }
        });
    });

    function updateThemeIcons(isDark) {
        themeToggleBtns.forEach((btn) => {
            btn.classList.remove("btn-dark", "btn-light");
            if (isDark) {
                btn.innerHTML = '<i class="bi bi-sun-fill" aria-hidden="true"></i>';
                btn.title = "Switch to light theme";
                btn.setAttribute("aria-label", "Switch to light theme");
            } else {
                btn.innerHTML = '<i class="bi bi-moon-fill" aria-hidden="true"></i>';
                btn.title = "Switch to dark theme";
                btn.setAttribute("aria-label", "Switch to dark theme");
            }
        });
    }

    /* ==========================================================================
       5. Formspree Contact Form Submission
       ========================================================================== */
    const contactForm = document.querySelector("#contact-form");
    const contactNotification = document.querySelector("#contact-notification");

    if (contactForm && contactNotification) {
        let notificationTimeout;

        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonContent = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: { Accept: "application/json" }
                });

                if (!response.ok) {
                    throw new Error(`Contact form request failed with status ${response.status}`);
                }

                contactForm.reset();
                contactNotification.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Thank you! Your message has been sent successfully.';
                contactNotification.className = "alert alert-success position-fixed top-0 start-50 translate-middle-x mt-3 w-100 shadow";
            } catch (error) {
                console.error("Could not send contact form:", error);
                contactNotification.innerHTML = '<i class="bi bi-exclamation-triangle-fill me-2"></i>Message could not be sent. Please email directly at hasnanrao50@gmail.com.';
                contactNotification.className = "alert alert-danger position-fixed top-0 start-50 translate-middle-x mt-3 w-100 shadow";
            } finally {
                contactNotification.classList.remove("d-none");
                contactNotification.style.maxWidth = "520px";
                contactNotification.style.zIndex = "1090";
                contactNotification.setAttribute("role", "alert");
                contactNotification.setAttribute("aria-live", "assertive");

                window.clearTimeout(notificationTimeout);
                notificationTimeout = window.setTimeout(() => {
                    contactNotification.classList.add("d-none");
                }, 5000);

                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonContent;
            }
        });
    }
});
