// === BACKGROUND CANVAS STARDUST & 3D HELIX LOGIC ===
// --- Background Canvas Stardust Logic ---
        const canvas = document.getElementById('bg-canvas');
        const ctx = canvas.getContext('2d', { alpha: true }); 

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const N = 4000;
        const stardustParticles = [];

        function getRandomColor() {
            const colors = ['#B673EC', '#ffffff', '#D9A6FF', '#E6C2FF', '#FFFFFF'];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        function initParticles() {
            stardustParticles.length = 0;

            for (let i = 0; i < N; i++) {
                stardustParticles.push({
                    t1: {
                        x: Math.random(),
                        y: Math.random()
                    },
                    size: Math.random() * 1.0 + 0.5, 
                    baseAlpha: Math.random() * 0.6 + 0.4, 
                    targetAlpha: 0, currentAlpha: 0, 
                    color: getRandomColor(),
                    seed: Math.random(), seedX: Math.random(), seedY: Math.random()
                });
            }
        }

        initParticles();

        function lerp(start, end, amt) {
            return (1 - amt) * start + amt * end;
        }

        function smoothstep(min, max, value) {
            const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
            return x * x * (3 - 2 * x);
        }

        // GSAP ScrollTrigger connect
        const scrollAnim = { progress: 0 };
        gsap.to(scrollAnim, {
            progress: 1.0,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: true
            }
        });

        // Initialize Lenis Smooth Scroll
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true
        });

        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
        window.portfolioLenis = lenis;

        // Route anchor links through Lenis with fixed-header offset
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const hash = anchor.getAttribute('href');
                if (!hash || hash === '#') return;
                const target = document.querySelector(hash);
                if (!target) return;
                e.preventDefault();
                lenis.scrollTo(target, { offset: hash === '#home' ? 0 : -90 });
            });
        });

        let lastWinWidth = window.innerWidth;
        function resize() {
            if (window.innerWidth === lastWinWidth && canvas.width !== 0) return;
            lastWinWidth = window.innerWidth;

            const dpr = window.devicePixelRatio || 1;
            width = window.innerWidth;
            height = window.innerHeight;

            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.scale(dpr, dpr);
        }

        window.addEventListener('resize', debounce(resize, 250));
        resize();

        function animateBackground(timestamp) {
            const time = timestamp * 0.001 || 0;
            ctx.clearRect(0, 0, width, height);

            const progress = scrollAnim.progress;
            const heroFade = smoothstep(0.04, 0.16, progress);

            // In the hero section, keep canvas clean with zero particle rendering
            if (heroFade <= 0.001) {
                requestAnimationFrame(animateBackground);
                return;
            }

            const footerTitle = document.querySelector('.footer-hero-title');
            const rect2 = footerTitle ? footerTitle.getBoundingClientRect() : { left: width*0.1, top: height*0.35, width: width*0.8, height: height*0.25 };
            const bottomCenter = { x: rect2.left + rect2.width / 2, y: rect2.top + rect2.height / 2 };

            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            ctx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
            const offsetWeight = Math.sin(progress * Math.PI);
            let helixWeight = smoothstep(0.18, 0.42, progress);

            const projectsSection = document.getElementById('projects');
            let scatterWeight = 0;
            if (projectsSection) {
                const projRect = projectsSection.getBoundingClientRect();
                const viewMid = (projRect.top + projRect.bottom) / 2;
                const viewH = window.innerHeight;
                const normalizedPos = (viewMid - viewH / 2) / viewH;
                if (projRect.top < viewH && projRect.bottom > 0) {
                    scatterWeight = smoothstep(0.8, 0.2, Math.abs(normalizedPos));
                }
            }

            const effectiveHelixWeight = helixWeight * (1.0 - scatterWeight);
            const excessAlpha = 1.0 - smoothstep(0.05, 0.15, progress);

            for (let i = 0; i < N; i++) {
                const p = stardustParticles[i];
                if (!p) continue;

                if (i >= 1200 && excessAlpha <= 0.001) continue;

                const t1X = p.t1.x * width;
                const t1Y = p.t1.y * height;

                const angle = (time * 0.35) + (p.seed * Math.PI * 2);
                const ringNoise = (p.seedX - 0.5) * 6;
                const orbitRadiusX = Math.min(width * 0.34, Math.max(180, rect2.width * 0.36)) + ringNoise;
                const orbitRadiusY = Math.min(90, Math.max(58, rect2.height * 0.46)) + ringNoise;

                const t2X = bottomCenter.x + Math.cos(angle) * orbitRadiusX;
                const t2Y = bottomCenter.y + Math.sin(angle) * orbitRadiusY + (Math.cos(angle) * 16);
                p.targetAlpha = lerp(p.baseAlpha, 0.16, progress);

                const baseX = lerp(t1X, t2X, progress);
                const baseY = lerp(t1Y, t2Y, progress);
                const randOffsetX = (p.seedX - 0.5) * width * 1.3;
                const randOffsetY = (p.seedY - 0.5) * height * 1.3;

                const helixAngle = (baseY * 0.0055) + (progress * Math.PI * 5) + (p.seed * Math.PI * 2) + (time * 0.25);
                const helixRadius = width * 0.22 + p.seed * width * 0.12;
                const helixOffsetX = Math.cos(helixAngle) * helixRadius;
                const helixOffsetZ = Math.sin(helixAngle) * helixRadius;
                const helixOffsetY = helixOffsetZ * 0.15;

                const finalOffsetX = lerp(randOffsetX, helixOffsetX, effectiveHelixWeight) * offsetWeight;
                const finalOffsetY = lerp(randOffsetY, helixOffsetY, effectiveHelixWeight) * offsetWeight;

                const scatterBoost = 1.0 + scatterWeight * 0.6;
                const activeZ = lerp(0, helixOffsetZ, effectiveHelixWeight) * offsetWeight;
                const maxRadius = width * 0.35;
                const depthScale = 1.0 + (activeZ / Math.max(1, maxRadius)) * 0.45;
                const renderSize = p.size * depthScale;
                const depthAlpha = 0.65 + (activeZ / Math.max(1, maxRadius)) * 0.35;

                p.currentAlpha += (p.targetAlpha - p.currentAlpha) * 0.1;

                let currentParticleAlpha = (i >= 1200) ? p.currentAlpha * excessAlpha : p.currentAlpha;
                const scatterAlphaDim = 1.0 - scatterWeight * 0.25;
                const footerGrainEase = 1.0 - smoothstep(0.75, 1.0, progress) * 0.45;
                const renderAlpha = currentParticleAlpha * depthAlpha * scatterAlphaDim * footerGrainEase * heroFade;

                const drawX = baseX + finalOffsetX * scatterBoost;
                const drawY = baseY + finalOffsetY * scatterBoost;

                if (i === 1199) {
                    ctx.fillStyle = isLight ? '#2B1A11' : '#ffffff';
                    ctx.globalAlpha = heroFade * footerGrainEase;
                    ctx.beginPath();
                    ctx.arc(drawX, drawY, 4.5, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillStyle = isLight ? '#2B1A11' : p.color;
                    ctx.globalAlpha = isLight ? Math.min(0.45, renderAlpha * 1.4) : renderAlpha;
                    ctx.beginPath();
                    ctx.arc(drawX, drawY, isLight ? renderSize * 1.15 : renderSize, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            ctx.globalAlpha = 1.0;
            ctx.globalCompositeOperation = 'source-over';

            requestAnimationFrame(animateBackground);
        }
        requestAnimationFrame(animateBackground);
