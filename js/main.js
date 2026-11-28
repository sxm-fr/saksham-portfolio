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

// Navbar Scroll Collapse
// --- Navbar Scroll Collapse ---
        window.addEventListener('scroll', () => {
            const notch = document.querySelector('.notch');
            if (window.scrollY > 50) notch.classList.add('scrolled');
            else notch.classList.remove('scrolled');
        });

// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
});
