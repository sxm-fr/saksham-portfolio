// === BACKGROUND CANVAS STARDUST & 3D HELIX LOGIC ===
// --- Background Canvas Stardust Logic ---
        const canvas = document.getElementById('bg-canvas');
        const ctx = canvas.getContext('2d', { alpha: true }); 

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const N = 4000;
        const stardustParticles = [];
        let target1Points = [];
        let target2Points = [];

        function getPointsFromText(text, fontSize, isMobile) {
            const canvas2d = document.createElement('canvas');
            const ctx2d = canvas2d.getContext('2d', { willReadFrequently: true });
            
            const w = isMobile ? 1200 : 3000;
            const h = 400;
            canvas2d.width = w;
            canvas2d.height = h;

            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#ffffff';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.letterSpacing = isMobile ? '8px' : '12px';

            if (isMobile) {
                ctx2d.font = `600 ${fontSize * 0.9}px "Plus Jakarta Sans", sans-serif`;
                if (text === 'Engineering Intelligence') {
                    ctx2d.fillText('Engineering', w / 2, h / 2 - fontSize * 0.55);
                    ctx2d.fillText('Intelligence', w / 2, h / 2 + fontSize * 0.55);
                } else {
                    ctx2d.fillText("Let's", w / 2, h / 2 - fontSize * 0.65);
                    ctx2d.fillText("Build!", w / 2, h / 2 + fontSize * 0.65);
                }
            } else {
                ctx2d.font = `600 ${fontSize * 1.05}px "Plus Jakarta Sans", sans-serif`;
                if (text === 'Engineering Intelligence') {
                    ctx2d.fillText('Engineering Intelligence', w / 2, h / 2);
                } else {
                    ctx2d.fillText("Let's Build!", w / 2, h / 2);
                }
            }

            const imgData = ctx2d.getImageData(0, 0, w, h);
            const data = imgData.data;
            const points = [];
            const step = isMobile ? 4 : 5;

            for (let y = 0; y < h; y += step) {
                for (let x = 0; x < w; x += step) {
                    const idx = (y * w + x) * 4;
                    if (data[idx + 3] > 128) {
                        points.push({ x: x / w, y: y / h });
                    }
                }
            }

            if (points.length === 0) {
                points.push({ x: 0.5, y: 0.5 });
            }

            return points;
        }

        function getRandomColor() {
            const colors = ['#B673EC', '#ffffff', '#D9A6FF', '#E6C2FF', '#FFFFFF'];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        function precalculateTargets() {
            const isMobile = window.innerWidth < 768;
            target1Points = getPointsFromText('Engineering Intelligence', isMobile ? 125 : 150, isMobile);
            target2Points = getPointsFromText("Let's Build!", isMobile ? 125 : 155, isMobile);
        }

        function initParticles() {
            stardustParticles.length = 0;
            const textBudget = 850;

            for (let i = 0; i < N; i++) {
                const t1Index = Math.floor((i / N) * target1Points.length);
                const t1Point = target1Points[t1Index % target1Points.length] || {x: 0.5, y: 0.5};
                
                const t1Offset = {
                    x: t1Point.x + (Math.random() - 0.5) * 0.007,
                    y: t1Point.y + (Math.random() - 0.5) * 0.007
                };

                let t2Point = null;
                let isLeftover = false;

                if (i < textBudget && target2Points.length > 0) {
                    const t2Index = Math.floor((i / textBudget) * target2Points.length);
                    t2Point = target2Points[t2Index % target2Points.length];
                    isLeftover = false;
                } else {
                    t2Point = null;
                    isLeftover = true;
                }

                stardustParticles.push({
                    t1: t1Offset, t2: t2Point, isLeftover: isLeftover,
                    size: Math.random() * 1.0 + 0.5, 
                    baseAlpha: Math.random() * 0.6 + 0.4, 
                    targetAlpha: 0, currentAlpha: 0, 
                    color: getRandomColor(),
                    seed: Math.random(), seedX: Math.random(), seedY: Math.random()
                });
            }
        }

        function updateParticleTargets() {
            precalculateTargets();
            const textBudget = 850;

            for (let i = 0; i < N; i++) {
                const p = stardustParticles[i];
                if (!p) continue;

                const t1Index = Math.floor((i / N) * target1Points.length);
                const t1Point = target1Points[t1Index % target1Points.length] || {x: 0.5, y: 0.5};
                
                p.t1 = {
                    x: t1Point.x + (Math.random() - 0.5) * 0.007,
                    y: t1Point.y + (Math.random() - 0.5) * 0.007
                };

                if (i < textBudget && target2Points.length > 0) {
                    const t2Index = Math.floor((i / textBudget) * target2Points.length);
                    p.t2 = target2Points[t2Index % target2Points.length];
                    p.isLeftover = false;
                } else {
                    p.t2 = null;
                    p.isLeftover = true;
                }
            }
        }

        precalculateTargets();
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
        gsap.ticker.add(() => {
            ScrollTrigger.update();
        });
        gsap.ticker.lagSmoothing(0);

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
            updateParticleTargets();
        }

        window.addEventListener('resize', debounce(resize, 250));
        resize();

        function animateBackground(timestamp) {
            const time = timestamp * 0.001 || 0;
            ctx.clearRect(0, 0, width, height);

            const progress = scrollAnim.progress;
            const trigger = document.getElementById('hero-text-trigger');
            const footerTitle = document.querySelector('.footer-hero-title');

            const rect1 = trigger ? trigger.getBoundingClientRect() : { left: width*0.1, top: height*0.35, width: width*0.8, height: height*0.25 };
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

                const t1X = rect1.left + p.t1.x * rect1.width;
                const t1Y = rect1.top + p.t1.y * rect1.height;

                let t2X, t2Y;
                if (p.isLeftover) {
                    const angle = (time * 0.35) + (p.seed * Math.PI * 2);
                    const ringNoise = (p.seedX - 0.5) * 6;
                    const orbitRadiusX = 360 + ringNoise;
                    const orbitRadiusY = 90 + ringNoise;

                    t2X = bottomCenter.x + Math.cos(angle) * orbitRadiusX;
                    t2Y = bottomCenter.y + Math.sin(angle) * orbitRadiusY + (Math.cos(angle) * 20);
                    p.targetAlpha = lerp(p.baseAlpha, 0.5, progress);
                } else {
                    t2X = rect2.left + p.t2.x * rect2.width;
                    t2Y = rect2.top + p.t2.y * rect2.height;
                    p.targetAlpha = p.baseAlpha;
                }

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
                const renderAlpha = currentParticleAlpha * depthAlpha * scatterAlphaDim;

                const drawX = baseX + finalOffsetX * scatterBoost;
                const drawY = baseY + finalOffsetY * scatterBoost;

                if (p.isLeftover && i === 1199) {
                    ctx.fillStyle = isLight ? '#2B1A11' : '#ffffff';
                    ctx.globalAlpha = 1.0;
                    ctx.beginPath();
                    ctx.arc(drawX, drawY, 4.5, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillStyle = isLight ? '#2B1A11' : p.color;
                    ctx.globalAlpha = isLight ? Math.min(1.0, renderAlpha * 2.2) : renderAlpha;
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
