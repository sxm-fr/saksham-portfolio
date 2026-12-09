// === ROLES TYPEWRITER EFFECT ===
// --- Typewriter Effect for the Roles ---
        const roles = ['Data Scientist', 'Data Analyst', 'Tech Enthusiast','Web Developer','Python Developer','Machine Learning Enthusiast','Data Visualization Specialist'];
        let roleIndex = 0;
        let roleCharIndex = 0;
        let isDeletingRole = false;
        const rolesTarget = document.getElementById("roles-typewriter");

        function typeRoles() {
            if (!rolesTarget) return;
            const currentRole = roles[roleIndex];
            if (!isDeletingRole) {
                rolesTarget.innerText = currentRole.substring(0, roleCharIndex);
                roleCharIndex++;
                if (roleCharIndex <= currentRole.length) {
                    setTimeout(typeRoles, 100);
                } else {
                    isDeletingRole = true;
                    setTimeout(typeRoles, 1500);
                }
            } else {
                rolesTarget.innerText = currentRole.substring(0, roleCharIndex);
                roleCharIndex--;
                if (roleCharIndex >= 0) {
                    setTimeout(typeRoles, 50);
                } else {
                    isDeletingRole = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(typeRoles, 500);
                }
            }
        }

        function startTypewriter() {
            if (!rolesTarget || rolesTarget.dataset.typewriterInit === 'true') return;
            rolesTarget.dataset.typewriterInit = 'true';
            setTimeout(typeRoles, 300);
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startTypewriter, { once: true });
        } else {
            startTypewriter();
        }
