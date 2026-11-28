// === CUSTOM CURSOR LOGIC ===
// --- Custom Cursor Logic ---
        const cursor = document.getElementById('custom-cursor');
        const cursorText = cursor ? cursor.querySelector('.cursor-text') : null;
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let isDraggingPill = false;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            let distX = mouseX - cursorX;
            let distY = mouseY - cursorY;

            if (Math.abs(distX) > 0.05 || Math.abs(distY) > 0.05) {
                cursorX += distX * 0.15;
                cursorY += distY * 0.15;

                if (cursor) {
                    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
                }
            }
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Efficient Event Delegation for Hover Cursor
        document.addEventListener('mouseover', (e) => {
            if (isDraggingPill || !cursor || !cursorText) return;
            const target = e.target;

            if (target.closest('a[href^="#"]')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'NAVIGATE';
            } else if (target.closest('.filter-btn')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'SELECT';
            } else if (target.closest('.project-card')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'EXPLORE';
            } else if (target.closest('.profile-pic')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'SAKSHAM';
            } else if (target.closest('.skill-pill')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'GRAB';
            } else if (target.closest('.scroll-down-container')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'SCROLL';
            } else if (target.closest('.icon-bubble')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'INTERACT';
            } else if (target.closest('a[target="_blank"]')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'CONNECT';
            } else if (target.closest('.email-link')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'SAY HELLO';
            } else if (target.closest('.back-to-top')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'TOP';
            } else if (target.closest('a, button')) {
                cursor.classList.add('is-hovered'); cursorText.textContent = 'LINK';
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (isDraggingPill || !cursor || !cursorText) return;
            if (e.target.closest('a, button, .skill-pill, .project-card, .scroll-down-container, .icon-bubble, .profile-pic')) {
                cursor.classList.remove('is-hovered');
                cursorText.textContent = '';
            }
        });
