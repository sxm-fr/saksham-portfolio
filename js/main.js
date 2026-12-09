// === MAIN INITIALIZATION & SHARED UTILITIES ===

// Memory Optimization: Debounce Helper
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// --- Navbar Scroll Collapse ---
window.addEventListener('scroll', () => {
    const notch = document.querySelector('.notch');
    if (!notch) return;
    if (window.scrollY > 50) {
        notch.classList.add('scrolled');
    } else {
        notch.classList.remove('scrolled');
    }
});

// --- Theme Switcher (Light / Dark Mode) ---
function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    // Read stored theme preference (default to dark if unset)
    const storedTheme = localStorage.getItem('portfolio-theme');
    if (storedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }

    // Toggle theme on click/tap
    toggleBtn.addEventListener('click', () => {
        const isCurrentLight = document.documentElement.getAttribute('data-theme') === 'light';
        const nextTheme = isCurrentLight ? 'dark' : 'light';

        if (nextTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('portfolio-theme', 'dark');
        }

        // Re-render Lucide icons if necessary
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    });
}

// --- Scroll Spy: Current Section Underline in Status Bar ---
function initScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-links a');
    if (!navLinks.length) return;

    // Sections order as they appear on the page
    const sectionIds = ['home', 'about', 'experience', 'ideas', 'projects', 'contacts'];

    function updateActiveSection() {
        const navLinks = document.querySelectorAll('.nav-links a');
        if (!navLinks.length) return;
        const scrollPosition = window.scrollY + 220; // Offset for status bar
        const docHeight = document.documentElement.scrollHeight;
        const windowHeight = window.innerHeight;

        let activeId = '';

        // If scrolled to bottom of page, highlight the contacts section
        if (window.scrollY + windowHeight >= docHeight - 80) {
            activeId = 'contacts';
        } else {
            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const sec = document.getElementById(sectionIds[i]);
                if (sec) {
                    const top = sec.offsetTop;
                    if (scrollPosition >= top) {
                        activeId = sectionIds[i];
                        break;
                    }
                }
            }
        }

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${activeId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', debounce(updateActiveSection, 15));
    window.addEventListener('resize', debounce(updateActiveSection, 100));
    updateActiveSection();
}

// --- Scroll Reveal for "Let's talk." Editorial Underline ---
function initLetsTalkUnderline() {
    const accent = document.getElementById('letsTalkAccent');
    if (!accent) return;

    if (!('IntersectionObserver' in window)) {
        accent.classList.add('in-view');
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                accent.classList.add('in-view');
            } else {
                accent.classList.remove('in-view');
            }
        });
    }, { threshold: 0.2 });

    observer.observe(accent);
}

// --- Initialize Everything on DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initScrollSpy();
    initLetsTalkUnderline();

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
});
