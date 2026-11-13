/**
 * Three.js 3D Interactive Hero Background
 * Hasnain Tahir - MERN Stack Developer Portfolio
 * 
 * FEATURES:
 * - Floating wireframe & glass geometric shapes (Icosahedron, TorusKnot, Octahedron, Ring, Dodecahedron)
 * - Dynamic interactive particle field reacting smoothly to mouse movement and scroll
 * - Dark & Light theme reactive lighting and materials (auto switches with theme toggle)
 * - Performance optimized: pauses render loop when hero is off-screen, caps pixel ratio to 2, caps particle count
 * - Accessibility: respects prefers-reduced-motion (renders a static single frame)
 * 
 * CUSTOMIZATION GUIDE:
 * You can customize the 3D scene colors, rotation speeds, and particle counts at any time
 * by modifying the window.Portfolio3D.config object below, or setting it in the browser console.
 * 
 * Example:
 * window.Portfolio3D.config.rotationSpeed = 0.005; // Make shapes rotate faster
 * window.Portfolio3D.config.dark.primary = 0x00ffcc; // Change dark primary color
 * window.Portfolio3D.setTheme(true); // Re-apply theme colors
 */

(function () {
    'use strict';

    // Global configuration object accessible for easy customization
    window.Portfolio3D = {
        config: {
            rotationSpeed: 0.003,       // Base rotation speed of geometric shapes
            floatSpeed: 0.0018,         // Organic floating oscillation speed
            mouseSensitivity: 0.001,    // Camera & particle reaction to mouse coordinates
            scrollSensitivity: 0.0012,  // Camera reaction to page scrolling
            particleCountDesktop: 160,  // Cap particle count on desktop for smooth 60fps
            particleCountMobile: 50,    // Particle count on mobile/tablet devices
            
            // Dark Theme Palette (Deep Electric Blue & Vibrant Sky Cyan)
            dark: {
                primary: 0x38bdf8,      // Bright Cyan / Sky Blue
                secondary: 0x2563eb,    // Electric Royal Blue
                accent: 0x818cf8,       // Soft Violet / Indigo Accent
                particles: 0x7dd3fc,    // Particle Glow
                ambientIntensity: 0.75,
                lightIntensity: 1.8
            },
            
            // Light Theme Palette (Clean Royal Blue & Azure Cyan)
            light: {
                primary: 0x2563eb,      // Royal Blue
                secondary: 0x0284c7,    // Deep Ocean Cyan
                accent: 0x4f46e5,       // Deep Indigo Accent
                particles: 0x3b82f6,    // Blue Particles
                ambientIntensity: 0.95,
                lightIntensity: 1.4
            }
        },

        instance: null,

        // Quick helper to switch theme externally
        setTheme: function (isDark) {
            if (this.instance && typeof this.instance.updateTheme === 'function') {
                this.instance.updateTheme(isDark);
            }
        }
    };

    const config = window.Portfolio3D.config;

    class Hero3DScene {
        constructor() {
            this.container = document.getElementById('hero-three-container');
            if (!this.container || typeof THREE === 'undefined') {
                return;
            }

            this.heroSection = document.getElementById('home') || this.container.closest('.hero-wrapper');
            this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            this.isMobile = window.innerWidth < 768;
            this.isDark = document.body.classList.contains('dark-theme');
            this.isVisible = true;
            this.animationFrameId = null;

            // Mouse coordinates for smooth lerping (linear interpolation)
            this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
            this.scrollOffset = 0;

            this.initScene();
            this.initLights();
            this.initGeometry();
            this.initParticles();
            this.initEvents();
            this.initIntersectionObserver();

            // Start animation loop
            this.animate = this.animate.bind(this);
            this.start();
        }

        initScene() {
            const width = this.container.clientWidth || window.innerWidth;
            const height = this.container.clientHeight || Math.max(window.innerHeight, 600);

            this.scene = new THREE.Scene();

            // Perspective Camera
            this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
            this.camera.position.z = 24;

            // WebGL Renderer with transparency & high-performance flags
            this.renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance'
            });
            this.renderer.setSize(width, height);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            this.renderer.setClearColor(0x000000, 0);

            // Canvas Element
            this.canvas = this.renderer.domElement;
            this.canvas.setAttribute('aria-hidden', 'true');
            this.canvas.style.position = 'absolute';
            this.canvas.style.top = '0';
            this.canvas.style.left = '0';
            this.canvas.style.width = '100%';
            this.canvas.style.height = '100%';
            this.canvas.style.pointerEvents = 'none';

            // Clean any previous canvas before appending
            while (this.container.firstChild) {
                this.container.removeChild(this.container.firstChild);
            }
            this.container.appendChild(this.canvas);
        }

        initLights() {
            const currentTheme = this.isDark ? config.dark : config.light;

            // Ambient light
            this.ambientLight = new THREE.AmbientLight(0xffffff, currentTheme.ambientIntensity);
            this.scene.add(this.ambientLight);

            // Point Light 1 (Cyan / Primary)
            this.pointLight1 = new THREE.PointLight(currentTheme.primary, currentTheme.lightIntensity, 65);
            this.pointLight1.position.set(12, 12, 10);
            this.scene.add(this.pointLight1);

            // Point Light 2 (Blue / Secondary)
            this.pointLight2 = new THREE.PointLight(currentTheme.secondary, currentTheme.lightIntensity, 65);
            this.pointLight2.position.set(-14, -10, 8);
            this.scene.add(this.pointLight2);

            // Directional Light
            this.dirLight = new THREE.DirectionalLight(0xffffff, 0.45);
            this.dirLight.position.set(0, 20, 15);
            this.scene.add(this.dirLight);
        }

        initGeometry() {
            this.shapesGroup = new THREE.Group();
            this.shapes = [];

            const currentTheme = this.isDark ? config.dark : config.light;

            // Shape 1: Outer Wireframe Icosahedron (Right background)
            const icosaGeometry = new THREE.IcosahedronGeometry(6.5, 1);
            const icosaWireMat = new THREE.MeshStandardMaterial({
                color: currentTheme.primary,
                wireframe: true,
                transparent: true,
                opacity: this.isDark ? 0.36 : 0.24,
                roughness: 0.3,
                metalness: 0.8
            });
            const icosaMesh = new THREE.Mesh(icosaGeometry, icosaWireMat);
            icosaMesh.position.set(10, 2, -3);
            this.shapesGroup.add(icosaMesh);
            this.shapes.push({
                mesh: icosaMesh,
                rotX: 0.0035,
                rotY: 0.0055,
                basePos: new THREE.Vector3(10, 2, -3),
                floatFactor: 0.75
            });

            // Shape 2: Glass Torus Knot (Left background)
            const torusGeometry = new THREE.TorusKnotGeometry(3.6, 0.85, 75, 16);
            const torusMat = new THREE.MeshStandardMaterial({
                color: currentTheme.secondary,
                wireframe: true,
                transparent: true,
                opacity: this.isDark ? 0.3 : 0.2,
                roughness: 0.2,
                metalness: 0.9
            });
            const torusMesh = new THREE.Mesh(torusGeometry, torusMat);
            torusMesh.position.set(-12, 3, -4);
            this.shapesGroup.add(torusMesh);
            this.shapes.push({
                mesh: torusMesh,
                rotX: -0.0045,
                rotY: 0.004,
                basePos: new THREE.Vector3(-12, 3, -4),
                floatFactor: 0.9
            });

            // Shape 3: Octahedron (Lower right)
            const octaGeometry = new THREE.OctahedronGeometry(3.2, 0);
            const octaMat = new THREE.MeshStandardMaterial({
                color: currentTheme.accent,
                wireframe: true,
                transparent: true,
                opacity: this.isDark ? 0.38 : 0.25,
                roughness: 0.4
            });
            const octaMesh = new THREE.Mesh(octaGeometry, octaMat);
            octaMesh.position.set(13, -7, -2);
            this.shapesGroup.add(octaMesh);
            this.shapes.push({
                mesh: octaMesh,
                rotX: 0.006,
                rotY: -0.005,
                basePos: new THREE.Vector3(13, -7, -2),
                floatFactor: 1.1
            });

            // Shape 4: Floating Ring / Torus (Lower left)
            const ringGeometry = new THREE.TorusGeometry(4.8, 0.16, 16, 60);
            const ringMat = new THREE.MeshBasicMaterial({
                color: currentTheme.primary,
                transparent: true,
                opacity: this.isDark ? 0.26 : 0.16
            });
            const ringMesh = new THREE.Mesh(ringGeometry, ringMat);
            ringMesh.position.set(-8, -6, -2);
            ringMesh.rotation.x = Math.PI / 3;
            this.shapesGroup.add(ringMesh);
            this.shapes.push({
                mesh: ringMesh,
                rotX: 0.003,
                rotY: 0.003,
                basePos: new THREE.Vector3(-8, -6, -2),
                floatFactor: 0.8
            });

            // Shape 5: Dodecahedron (Upper center)
            const dodecaGeometry = new THREE.DodecahedronGeometry(2.2, 0);
            const dodecaMat = new THREE.MeshStandardMaterial({
                color: currentTheme.primary,
                wireframe: true,
                transparent: true,
                opacity: this.isDark ? 0.35 : 0.22
            });
            const dodecaMesh = new THREE.Mesh(dodecaGeometry, dodecaMat);
            dodecaMesh.position.set(-2, 10, -5);
            this.shapesGroup.add(dodecaMesh);
            this.shapes.push({
                mesh: dodecaMesh,
                rotX: -0.004,
                rotY: 0.006,
                basePos: new THREE.Vector3(-2, 10, -5),
                floatFactor: 1.2
            });

            this.scene.add(this.shapesGroup);
        }

        initParticles() {
            const count = this.isMobile ? config.particleCountMobile : config.particleCountDesktop;
            const currentTheme = this.isDark ? config.dark : config.light;

            const positions = new Float32Array(count * 3);
            const scales = new Float32Array(count);
            this.particleVelocities = [];

            // Spawn particles in a deep volume around camera view
            for (let i = 0; i < count; i++) {
                positions[i * 3] = (Math.random() - 0.5) * 48;
                positions[i * 3 + 1] = (Math.random() - 0.5) * 36;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 32;

                scales[i] = Math.random() * 0.8 + 0.4;

                this.particleVelocities.push({
                    vx: (Math.random() - 0.5) * 0.012,
                    vy: (Math.random() - 0.5) * 0.012,
                    vz: (Math.random() - 0.5) * 0.01
                });
            }

            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

            // Soft circular particle canvas texture
            const particleTexture = this.createParticleTexture();

            this.particleMaterial = new THREE.PointsMaterial({
                color: currentTheme.particles,
                size: this.isMobile ? 0.45 : 0.55,
                map: particleTexture,
                transparent: true,
                opacity: this.isDark ? 0.75 : 0.55,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });

            this.particleSystem = new THREE.Points(geometry, this.particleMaterial);
            this.scene.add(this.particleSystem);
        }

        createParticleTexture() {
            const canvas = document.createElement('canvas');
            canvas.width = 64;
            canvas.height = 64;
            const ctx = canvas.getContext('2d');

            const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.3, 'rgba(56, 189, 248, 0.85)');
            gradient.addColorStop(0.7, 'rgba(37, 99, 235, 0.25)');
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(32, 32, 32, 0, Math.PI * 2);
            ctx.fill();

            const texture = new THREE.CanvasTexture(canvas);
            texture.needsUpdate = true;
            return texture;
        }

        initEvents() {
            // Track mouse movement
            window.addEventListener('mousemove', (e) => {
                const halfX = window.innerWidth / 2;
                const halfY = window.innerHeight / 2;
                this.mouse.targetX = (e.clientX - halfX) / halfX;
                this.mouse.targetY = (e.clientY - halfY) / halfY;
            }, { passive: true });

            // Track scroll position
            window.addEventListener('scroll', () => {
                this.scrollOffset = window.scrollY || window.pageYOffset;
            }, { passive: true });

            // Handle window resizing
            window.addEventListener('resize', () => {
                this.onResize();
            }, { passive: true });

            // Listen for theme changes dispatched from main.js
            window.addEventListener('themeChanged', (e) => {
                const isDark = e.detail ? e.detail.isDark : document.body.classList.contains('dark-theme');
                this.updateTheme(isDark);
            });
        }

        initIntersectionObserver() {
            if (!this.heroSection || !('IntersectionObserver' in window)) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    this.isVisible = entry.isIntersecting;
                    if (this.isVisible && !this.animationFrameId) {
                        this.start();
                    } else if (!this.isVisible && this.animationFrameId) {
                        this.stop();
                    }
                });
            }, { threshold: 0.05 });

            observer.observe(this.heroSection);
        }

        updateTheme(isDark) {
            this.isDark = isDark;
            const theme = isDark ? config.dark : config.light;

            if (this.ambientLight) {
                this.ambientLight.intensity = theme.ambientIntensity;
            }
            if (this.pointLight1) {
                this.pointLight1.color.setHex(theme.primary);
                this.pointLight1.intensity = theme.lightIntensity;
            }
            if (this.pointLight2) {
                this.pointLight2.color.setHex(theme.secondary);
                this.pointLight2.intensity = theme.lightIntensity;
            }
            if (this.particleMaterial) {
                this.particleMaterial.color.setHex(theme.particles);
                this.particleMaterial.opacity = isDark ? 0.75 : 0.55;
            }

            // Update materials of shapes
            if (this.shapes && this.shapes.length > 0) {
                this.shapes.forEach((item, index) => {
                    if (item.mesh && item.mesh.material) {
                        const col = (index % 3 === 0) ? theme.primary : (index % 3 === 1) ? theme.secondary : theme.accent;
                        item.mesh.material.color.setHex(col);
                        item.mesh.material.opacity = isDark ? 0.36 : 0.22;
                    }
                });
            }
        }

        onResize() {
            if (!this.container || !this.camera || !this.renderer) return;

            const width = this.container.clientWidth || window.innerWidth;
            const height = this.container.clientHeight || Math.max(window.innerHeight, 600);

            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();

            this.renderer.setSize(width, height);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        }

        start() {
            if (this.isReducedMotion) {
                // In reduced motion mode, render one static frame
                this.renderFrame(0);
                return;
            }
            if (!this.animationFrameId) {
                this.animate(performance.now());
            }
        }

        stop() {
            if (this.animationFrameId) {
                cancelAnimationFrame(this.animationFrameId);
                this.animationFrameId = null;
            }
        }

        animate(timestamp) {
            if (!this.isVisible) {
                this.animationFrameId = null;
                return;
            }

            this.renderFrame(timestamp);
            this.animationFrameId = requestAnimationFrame(this.animate);
        }

        renderFrame(timestamp) {
            const time = timestamp * 0.001;

            // Smooth interpolation for mouse parallax
            this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
            this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

            // Camera subtle tilt based on mouse & scroll
            this.camera.position.x = this.mouse.x * 2.2;
            this.camera.position.y = -this.mouse.y * 1.8 - (this.scrollOffset * config.scrollSensitivity);
            this.camera.lookAt(0, 0, 0);

            // Animate shapes
            if (this.shapes) {
                this.shapes.forEach((item, idx) => {
                    item.mesh.rotation.x += item.rotX;
                    item.mesh.rotation.y += item.rotY;

                    // Organic floating oscillation
                    const floatOffset = Math.sin(time * 1.5 + idx) * item.floatFactor;
                    item.mesh.position.y = item.basePos.y + floatOffset;
                    item.mesh.position.x = item.basePos.x + Math.cos(time * 1.2 + idx) * 0.4;
                });
            }

            // Animate particles
            if (this.particleSystem && this.particleSystem.geometry) {
                const pos = this.particleSystem.geometry.attributes.position.array;
                const count = pos.length / 3;

                for (let i = 0; i < count; i++) {
                    const idx = i * 3;
                    const vel = this.particleVelocities[i];

                    pos[idx] += vel.vx + (this.mouse.x * 0.01);
                    pos[idx + 1] += vel.vy - (this.mouse.y * 0.01);
                    pos[idx + 2] += vel.vz;

                    // Bounds bounce/wrap around
                    if (pos[idx] > 25) pos[idx] = -25;
                    if (pos[idx] < -25) pos[idx] = 25;
                    if (pos[idx + 1] > 20) pos[idx + 1] = -20;
                    if (pos[idx + 1] < -20) pos[idx + 1] = 20;
                }
                this.particleSystem.geometry.attributes.position.needsUpdate = true;
                this.particleSystem.rotation.y = time * 0.02 + (this.mouse.x * 0.1);
            }

            // Render scene
            this.renderer.render(this.scene, this.camera);
        }
    }

    // Auto-initialize when DOM and Three.js are ready
    function tryInit() {
        if (typeof THREE !== 'undefined') {
            window.Portfolio3D.instance = new Hero3DScene();
        } else {
            window.addEventListener('DOMContentLoaded', () => {
                if (typeof THREE !== 'undefined') {
                    window.Portfolio3D.instance = new Hero3DScene();
                }
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tryInit);
    } else {
        tryInit();
    }
})();
