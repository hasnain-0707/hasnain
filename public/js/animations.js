/**
 * Advanced Animations & Scroll Interactions
 * Hasnain Tahir - MERN Stack Developer Portfolio
 * 
 * FEATURES:
 * - Lenis Smooth Scrolling integrated with GSAP ScrollTrigger
 * - Desktop Custom Cursor (Center Dot + Smooth Spring Follower Ring)
 * - 3D Tilt & Dynamic Glare Effect on Cards (VanillaTilt CDN + Custom Fallback)
 * - Magnetic Physics on Primary Buttons, Social Links & CTAs
 * - Hero Profile Image Mouse-Parallax & 3D Tilt
 * - Top Scroll Progress Indicator Bar
 * - Active Navbar Link Tracker on Scroll
 * - Back-to-Top Floating Button with Smooth Glide
 * - GSAP ScrollTrigger Entrance Staggers & Split Section Reveals
 * - About Section Stats Counter Animation
 * - Smooth Anchor Link Interceptor
 */

(function () {
    'use strict';

    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.addEventListener('DOMContentLoaded', () => {
        initLenisScroll();
        initScrollProgress();
        initCustomCursor();
        init3DTilt();
        initHeroParallax();
        initMagneticButtons();
        initActiveNavTracking();
        initBackToTop();
        initSmoothAnchorLinks();
        initGsapAnimations();
    });

    /* ==========================================================================
       1. Lenis Smooth Scrolling
       ========================================================================== */
    let lenisInstance = null;

    function initLenisScroll() {
        if (isReducedMotion || typeof Lenis === 'undefined') return;

        try {
            lenisInstance = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                orientation: 'vertical',
                gestureOrientation: 'vertical',
                smoothWheel: true,
                wheelMultiplier: 1,
                touchMultiplier: 1.5,
                infinite: false
            });

            // Connect Lenis to GSAP ScrollTrigger if available
            if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
                lenisInstance.on('scroll', ScrollTrigger.update);

                gsap.ticker.add((time) => {
                    lenisInstance.raf(time * 1000);
                });
                gsap.ticker.lagSmoothing(0);
            } else {
                function raf(time) {
                    lenisInstance.raf(time);
                    requestAnimationFrame(raf);
                }
                requestAnimationFrame(raf);
            }

            // Expose globally for external smooth scroll triggers
            window.portfolioLenis = lenisInstance;
        } catch (e) {
            console.warn('Lenis could not be initialized:', e);
        }
    }

    /* ==========================================================================
       2. Scroll Progress Bar
       ========================================================================== */
    function initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        if (!progressBar) return;

        function updateProgress() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = Math.min(progress, 100) + '%';
        }

        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }

    /* ==========================================================================
       3. Custom Cursor (Desktop Only)
       ========================================================================== */
    function initCustomCursor() {
        const isFinePointer = window.matchMedia('(pointer: fine)').matches;
        if (!isFinePointer || window.innerWidth < 992 || isReducedMotion) return;

        const dot = document.getElementById('cursor-dot');
        const follower = document.getElementById('cursor-follower');
        if (!dot || !follower) return;

        let mouseX = -100, mouseY = -100;
        let followerX = -100, followerY = -100;
        let isVisible = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (!isVisible) {
                dot.style.opacity = '1';
                follower.style.opacity = '1';
                followerX = mouseX;
                followerY = mouseY;
                isVisible = true;
            }

            dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            dot.style.opacity = '0';
            follower.style.opacity = '0';
            isVisible = false;
        });

        // Smooth spring physics for follower ring
        function renderFollower() {
            if (isVisible) {
                followerX += (mouseX - followerX) * 0.16;
                followerY += (mouseY - followerY) * 0.16;
                follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
            }
            requestAnimationFrame(renderFollower);
        }
        requestAnimationFrame(renderFollower);

        // Hover expansions on interactive elements
        const hoverTargets = document.querySelectorAll('a, button, .btn1, .nav2, .project-card, .service-card, .skill-tech-card, .tech-card, .social-link, .stat-item');
        hoverTargets.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                follower.classList.add('is-hovering');
                dot.classList.add('is-hovering');
            });
            el.addEventListener('mouseleave', () => {
                follower.classList.remove('is-hovering');
                dot.classList.remove('is-hovering');
            });
        });
    }

    /* ==========================================================================
       4. 3D Tilt & Glare on Cards
       ========================================================================== */
    function init3DTilt() {
        if (isReducedMotion) return;

        const tiltCards = document.querySelectorAll('.project-card, .service-card, .about-card, .contact-panel, .contact-form');

        // Check if VanillaTilt library is loaded via CDN
        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(Array.from(tiltCards), {
                max: 10,
                speed: 400,
                perspective: 1100,
                glare: true,
                'max-glare': 0.22,
                scale: 1.02
            });
        } else {
            // High-performance vanilla JS 3D tilt fallback with glare
            tiltCards.forEach((card) => {
                card.classList.add('card-3d');
                let glare = card.querySelector('.card-glare');
                if (!glare) {
                    glare = document.createElement('div');
                    glare.className = 'card-glare';
                    card.appendChild(glare);
                }

                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateX = ((y - centerY) / centerY) * -8;
                    const rotateY = ((x - centerX) / centerX) * 8;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`;
                    card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
                    card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
                    card.style.transition = 'transform 0.5s ease';
                });

                card.addEventListener('mouseenter', () => {
                    card.style.transition = 'transform 0.1s ease-out';
                });
            });
        }
    }

    /* ==========================================================================
       5. Hero Profile Mouse Parallax & 3D Tilt
       ========================================================================== */
    function initHeroParallax() {
        if (isReducedMotion || window.innerWidth < 992) return;

        const hero = document.getElementById('home') || document.querySelector('.hero-section');
        const tiltWrapper = document.querySelector('.hero-tilt-wrapper') || document.querySelector('.image-wrapper');
        const badges = document.querySelectorAll('.hero-badge');
        if (!hero || !tiltWrapper) return;

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
            const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

            // Tilt the profile image
            const rotX = mouseY * -18;
            const rotY = mouseX * 22;
            tiltWrapper.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;

            // Deep parallax on floating badges
            badges.forEach((badge, idx) => {
                const depth = (idx + 1) * 18;
                const badgeX = mouseX * depth;
                const badgeY = mouseY * depth;
                badge.style.transform = `translate3d(${badgeX}px, ${badgeY}px, 20px)`;
            });
        });

        hero.addEventListener('mouseleave', () => {
            tiltWrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            tiltWrapper.style.transition = 'transform 0.6s ease';
            badges.forEach((badge) => {
                badge.style.transform = 'translate3d(0, 0, 0)';
                badge.style.transition = 'transform 0.6s ease';
            });
        });

        hero.addEventListener('mouseenter', () => {
            tiltWrapper.style.transition = 'transform 0.12s ease-out';
            badges.forEach((badge) => {
                badge.style.transition = 'transform 0.12s ease-out';
            });
        });
    }

    /* ==========================================================================
       6. Magnetic Button Physics
       ========================================================================== */
    function initMagneticButtons() {
        if (isReducedMotion || window.innerWidth < 992) return;

        const magneticEls = document.querySelectorAll('.btn1, .theme-toggle, .social-link, .project-action, .back-to-top, .splash-skip');

        magneticEls.forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const btnCenterX = rect.left + rect.width / 2;
                const btnCenterY = rect.top + rect.height / 2;

                const deltaX = (e.clientX - btnCenterX) * 0.35;
                const deltaY = (e.clientY - btnCenterY) * 0.35;

                if (typeof gsap !== 'undefined') {
                    gsap.to(btn, { x: deltaX, y: deltaY, duration: 0.25, ease: 'power2.out' });
                } else {
                    btn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
                }
            });

            btn.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
                } else {
                    btn.style.transform = 'translate(0, 0)';
                    btn.style.transition = 'transform 0.4s ease';
                }
            });

            btn.addEventListener('mouseenter', () => {
                if (typeof gsap === 'undefined') {
                    btn.style.transition = 'transform 0.1s ease-out';
                }
            });
        });
    }

    /* ==========================================================================
       7. Active Navbar Link Tracking
       ========================================================================== */
    function initActiveNavTracking() {
        const sections = document.querySelectorAll('section[id], div[id="home"], header[id="home"]');
        const navLinks = document.querySelectorAll('.navmain .nav2');
        if (!sections.length || !navLinks.length) return;

        function updateActiveLink() {
            const scrollPos = (window.scrollY || window.pageYOffset) + 200;

            sections.forEach((section) => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');

                if (scrollPos >= top && scrollPos < top + height) {
                    navLinks.forEach((link) => {
                        const href = link.getAttribute('href');
                        if (href === `#${id}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }

        window.addEventListener('scroll', updateActiveLink, { passive: true });
        updateActiveLink();
    }

    /* ==========================================================================
       8. Back to Top Button
       ========================================================================== */
    function initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        if (!backToTopBtn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('is-visible');
            } else {
                backToTopBtn.classList.remove('is-visible');
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (lenisInstance) {
                lenisInstance.scrollTo(0, { duration: 1.2 });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    /* ==========================================================================
       9. Smooth Anchor Links & Navbar Offset
       ========================================================================== */
    function initSmoothAnchorLinks() {
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId === '') return;

                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    if (lenisInstance) {
                        lenisInstance.scrollTo(targetEl, { offset: -70, duration: 1.2 });
                    } else {
                        targetEl.scrollIntoView({ behavior: 'smooth' });
                    }

                    // Auto-close mobile hamburger menu if open
                    const navCollapse = document.getElementById('navbarContent');
                    if (navCollapse && navCollapse.classList.contains('show')) {
                        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                        if (bsCollapse) bsCollapse.hide();
                    }
                }
            });
        });
    }

    /* ==========================================================================
       10. GSAP & ScrollTrigger Staggers & Section Reveals
       ========================================================================== */
    function initGsapAnimations() {
        if (isReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        gsap.registerPlugin(ScrollTrigger);

        // Hero headline reveal
        gsap.from('.hero-section .animate-slide-up', {
            opacity: 0,
            y: 40,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            delay: 0.2
        });

        // Parallax on gradient background blob
        gsap.to('.gradient-blob', {
            scrollTrigger: {
                trigger: '#home',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            },
            y: 120,
            scale: 1.15
        });

        // Section headers reveal
        const sectionHeaders = document.querySelectorAll('.section-heading, .skills-heading, #about .text-center');
        sectionHeaders.forEach((header) => {
            gsap.from(header.children, {
                scrollTrigger: {
                    trigger: header,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 35,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power3.out'
            });
        });

        // About profile image & bio reveal
        gsap.from('.about-profile-img', {
            scrollTrigger: {
                trigger: '#about',
                start: 'top 80%'
            },
            opacity: 0,
            scale: 0.9,
            duration: 1,
            ease: 'power3.out'
        });

        // Staggered Project Cards entrance
        gsap.from('#projects .project-card', {
            scrollTrigger: {
                trigger: '#projects .row',
                start: 'top 82%'
            },
            opacity: 0,
            y: 60,
            duration: 0.9,
            stagger: 0.18,
            ease: 'power3.out'
        });

        // Staggered Service Cards entrance
        gsap.from('.services-section .service-card', {
            scrollTrigger: {
                trigger: '.services-section .row',
                start: 'top 82%'
            },
            opacity: 0,
            y: 50,
            duration: 0.85,
            stagger: 0.16,
            ease: 'power3.out'
        });

        // Staggered Skill Categories entrance
        gsap.from('.skill-category-section', {
            scrollTrigger: {
                trigger: '.skills-categories',
                start: 'top 82%'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // About Section Stats Counter Animation
        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers.length > 0) {
            ScrollTrigger.create({
                trigger: '.stats-grid',
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    statNumbers.forEach((statEl) => {
                        const target = parseInt(statEl.getAttribute('data-target'), 10) || 0;
                        const suffix = statEl.getAttribute('data-suffix') || '';
                        const counter = { val: 0 };

                        gsap.to(counter, {
                            val: target,
                            duration: 2,
                            ease: 'power2.out',
                            onUpdate: () => {
                                statEl.innerHTML = `${Math.floor(counter.val)}<span>${suffix}</span>`;
                            }
                        });
                    });
                }
            });
        }
    }
})();
