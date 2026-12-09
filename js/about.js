// === INTRO SECTION SWITCHER & SCROLL REVEAL ===
// --- Intro Section Switcher & Scroll Reveal ---
        const roleStatements = {
            anyone: "I'm Saksham— a Data Science Enthusiast who blends creativity, technology, and rapid prototyping into experiences that feel genuinely human.",
            developer: "I'm Saksham— a developer focused on clean architecture, scalable algorithms, data science pipelines, and building robust backends with high performance.",
            designers: "I'm Saksham— an interactive builder dedicated to fluid micro-animations, glassmorphic aesthetics, and craft-driven web experiences.",
            engineers: "I'm Saksham— an engineering mind transforming complex datasets and machine learning concepts into elegant, functional digital solutions."
        };

        const filterBtns = document.querySelectorAll('.filter-btn');
        const bioText = document.getElementById('introBio');
        const introRightCard = document.querySelector('.intro-right-card');

        function splitTextIntoSpans(element, text) {
            const wordsArr = text.trim().split(/\s+/);
            element.innerHTML = wordsArr.map((word, index) => {
                return `<span class="fly-word" style="--word-index: ${index}">${word}</span>`;
            }).join('');
            element.dataset.splitDone = 'true';
        }

        if (bioText && bioText.dataset.splitDone !== 'true') {
            splitTextIntoSpans(bioText, bioText.textContent);
        }

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('active')) return;

                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const selectedRole = btn.getAttribute('data-role');
                const newStatement = roleStatements[selectedRole];

                bioText.classList.add('swap-out');

                setTimeout(() => {
                    if (introRightCard) introRightCard.classList.remove('reveal-active');

                    splitTextIntoSpans(bioText, newStatement);
                    bioText.classList.remove('swap-out');
                    bioText.classList.add('swap-in-start');

                    void bioText.offsetWidth;

                    bioText.classList.remove('swap-in-start');
                    if (introRightCard) {
                        introRightCard.classList.add('reveal-active');
                        if (window.triggerPageAnimatedPulse) {
                            window.triggerPageAnimatedPulse(introRightCard);
                        }
                    }
                }, 300);
            });
        });

        const scrollRevealLeft = document.getElementById('scrollRevealLeft');
        if (scrollRevealLeft) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) scrollRevealLeft.classList.add('reveal-active');
                    else scrollRevealLeft.classList.remove('reveal-active');
                });
            }, { threshold: 0.1 });
            observer.observe(scrollRevealLeft);
        }

        if (introRightCard) {
            const rightObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) introRightCard.classList.add('reveal-active');
                    else introRightCard.classList.remove('reveal-active');
                });
            }, { threshold: 0.1 });
            rightObserver.observe(introRightCard);
        }

        const aboutVisual = document.querySelector('.about-visual');
        if (aboutVisual) {
            const visualObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        aboutVisual.classList.add('reveal-active');
                        visualObserver.unobserve(aboutVisual); // Bulge in once on visit, then constant through
                    }
                });
            }, { threshold: 0.1 });
            visualObserver.observe(aboutVisual);
        }
