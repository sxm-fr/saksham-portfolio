// === INTERACTIVE GAME BOX (MATTER.JS PHYSICS) ===
// --- Interactive Game Box (Matter.js) ---
        let playgroundInitialized = false;
        let physicsEngine = null;
        let physicsRunner = null;
        let animationFrameId = null;
        let isLoopRunning = false;

        function initPlayground() {
            if (playgroundInitialized) return;
            const container = document.querySelector('.skills-container');
            const capsuleElements = document.querySelectorAll('.skill-capsule');
            if (!container || capsuleElements.length === 0) return;
            playgroundInitialized = true;

            const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter;
            const width = container.clientWidth;
            const height = container.clientHeight || 480;

            physicsEngine = Engine.create();
            // Slightly floatier gravity for better throwing and bouncing
            physicsEngine.gravity.y = 0.5;

            const render = Render.create({
                element: container,
                engine: physicsEngine,
                options: {
                    width: width, height: height,
                    wireframes: false, showDebug: false, background: 'transparent'
                }
            });

            if (render.canvas) {
                render.canvas.style.position = 'absolute';
                render.canvas.style.top = '0';
                render.canvas.style.left = '0';
                render.canvas.style.width = '100%';
                render.canvas.style.height = '100%';
                render.canvas.style.pointerEvents = 'none';
                render.canvas.style.opacity = '0';
            }

            const wallThickness = 60;
            // Increased restitution (0.9) to make the walls highly elastic/bouncy
            const wallOptions = { isStatic: true, restitution: 0.9, friction: 0.01 };
            const walls = [
                Bodies.rectangle(width / 2, height + wallThickness / 2, width * 2, wallThickness, wallOptions),
                Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions),
                Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions),
                Bodies.rectangle(width / 2, -1000, width * 2, wallThickness, wallOptions)
            ];
            Composite.add(physicsEngine.world, walls);

            let ceilingDropped = false;
            setTimeout(() => {
                if (walls[3] && physicsEngine) {
                    Matter.Body.setPosition(walls[3], { x: width / 2, y: -wallThickness / 2 });
                    ceilingDropped = true;
                }
            }, 1500);

            const capsuleBodies = [];
            capsuleElements.forEach((element, index) => {
                const bodyWidth = element.offsetWidth || element.getBoundingClientRect().width || 120;
                const bodyHeight = element.offsetHeight || element.getBoundingClientRect().height || 40;

                // Stop browser from natively dragging the HTML element so Matter.js handles it cleanly
                element.style.webkitUserDrag = "none";
                element.style.userSelect = "none";

                const colCount = Math.max(2, Math.floor(width / (bodyWidth + 20)));
                const row = Math.floor(index / colCount);
                const col = index % colCount;

                const colWidth = width / colCount;
                const minX = bodyWidth / 2 + 15;
                const maxX = Math.max(minX + 10, width - bodyWidth / 2 - 15);
                const targetX = (col + 0.5) * colWidth + (Math.random() - 0.5) * 20;
                const startX = Math.min(Math.max(targetX, minX), maxX);
                const startY = -40 - (row * 40);

                const body = Bodies.rectangle(startX, startY, bodyWidth, bodyHeight, {
                    chamfer: { radius: bodyHeight / 2 },
                    restitution: 0.95, // Highly elastic capsules so they bounce back fast
                    friction: 0.01,    // Slips nicely against walls
                    frictionAir: 0.01, // Maintains momentum when thrown
                    density: 0.002
                });
                body.element = element;
                body.cachedWidth = bodyWidth;
                body.cachedHeight = bodyHeight;
                capsuleBodies.push(body);
            });
            Composite.add(physicsEngine.world, capsuleBodies);

            const mouse = Mouse.create(container);
            // CRITICAL FIX: Lock pixel ratio to 1. Because your physics world coordinates rely on CSS pixels, 
            // a Mac Retina ratio of 2 misaligns the mouse drag hitboxes entirely.
            mouse.pixelRatio = 1;

            const mouseConstraint = MouseConstraint.create(physicsEngine, {
                mouse: mouse,
                constraint: { stiffness: 0.2, render: { visible: false } }
            });
            Composite.add(physicsEngine.world, mouseConstraint);

            mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
            mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

            Matter.Events.on(mouseConstraint, 'startdrag', () => {
                isDraggingPill = true;
                if (cursor) {
                    cursor.classList.add('is-grabbing', 'is-hovered');
                    if (cursorText) cursorText.textContent = 'GRABBING';
                }
            });
            Matter.Events.on(mouseConstraint, 'enddrag', () => {
                isDraggingPill = false;
                if (cursor) {
                    cursor.classList.remove('is-grabbing', 'is-hovered');
                    if (cursorText) cursorText.textContent = '';
                }
            });

            function updatePositions() {
                if (!isLoopRunning) return;
                capsuleBodies.forEach(body => {
                    if (body.element) {
                        const { x, y } = body.position;
                        const angle = body.angle;
                        const isHovered = body.element.matches(':hover');
                        const isActive = body.element.matches(':active') || (mouseConstraint.body === body);
                        const scale = isActive ? 0.95 : (isHovered ? 1.05 : 1.0);

                        body.element.style.transform = `translate(${x - body.cachedWidth / 2}px, ${y - body.cachedHeight / 2}px) rotate(${angle}rad) scale(${scale})`;
                        body.element.style.opacity = '1';
                    }
                });
                animationFrameId = requestAnimationFrame(updatePositions);
            }

            window.startPlaygroundLoop = function() {
                if (!isLoopRunning) {
                    isLoopRunning = true;
                    if (!physicsRunner) physicsRunner = Runner.create();
                    Runner.run(physicsRunner, physicsEngine);
                    updatePositions();
                }
            };

            window.stopPlaygroundLoop = function() {
                isLoopRunning = false;
                if (physicsRunner) Runner.stop(physicsRunner);
                if (animationFrameId) cancelAnimationFrame(animationFrameId);
            };

            Render.run(render);
            window.startPlaygroundLoop();

            window.addEventListener('resize', debounce(() => {
                const newWidth = container.clientWidth;
                const newHeight = container.clientHeight || 480;

                render.bounds.max.x = newWidth;
                render.bounds.max.y = newHeight;
                render.options.width = newWidth;
                render.options.height = newHeight;
                if (render.canvas) {
                    render.canvas.width = newWidth;
                    render.canvas.height = newHeight;
                }

                Matter.Body.setPosition(walls[0], { x: newWidth / 2, y: newHeight + wallThickness / 2 });
                Matter.Body.setPosition(walls[1], { x: -wallThickness / 2, y: newHeight / 2 });
                Matter.Body.setPosition(walls[2], { x: newWidth + wallThickness / 2, y: newHeight / 2 });
                const targetCeilingY = ceilingDropped ? -wallThickness / 2 : -1000;
                Matter.Body.setPosition(walls[3], { x: newWidth / 2, y: targetCeilingY });
            }, 250));
        }
        
        const ideasSection = document.getElementById('ideas');
        if (ideasSection) {
            const ideasObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (!playgroundInitialized) initPlayground();
                        else if (window.startPlaygroundLoop) window.startPlaygroundLoop();
                    } else {
                        if (playgroundInitialized && window.stopPlaygroundLoop) {
                            window.stopPlaygroundLoop();
                        }
                    }
                });
            }, { threshold: 0.1 });
            ideasObserver.observe(ideasSection);
        }
