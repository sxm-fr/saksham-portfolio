// === PROJECTS HORIZONTAL SCROLL (GSAP & SCROLLTRIGGER) ===
// --- Projects Horizontal Scroll ---
        (function initProjectsScroll() {
            gsap.registerPlugin(ScrollTrigger);

            const track = document.getElementById('projectsTrack');
            const progressFill = document.getElementById('projectsProgressFill');
            if (!track) return;

            const cards = track.querySelectorAll('.project-card');
            if (cards.length === 0) return;

            function getScrollDistance() {
                return Math.max(0, track.scrollWidth - window.innerWidth);
            }

            if (getScrollDistance() <= 0) {
                const progressWrap = document.querySelector('.projects-progress');
                if (progressWrap) progressWrap.style.display = 'none';
                return;
            }

            const tween = gsap.to(track, {
                x: () => -getScrollDistance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: '.projects-section',
                    pin: '.projects-pin-wrapper',
                    scrub: 1,
                    end: () => '+=' + getScrollDistance(),
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        if (progressFill) progressFill.style.width = (self.progress * 100) + '%';
                    }
                }
            });

            cards.forEach((card) => {
                gsap.fromTo(card, 
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: tween,
                            start: 'left 85%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            });

            // Prevent placeholder project links from jumping scroll position
            track.querySelectorAll('.project-card-link').forEach(link => {
                if (link.getAttribute('href') === '#') {
                    link.addEventListener('click', (e) => e.preventDefault());
                }
            });
        })();
