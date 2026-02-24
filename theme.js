// Manejo de tema claro/oscuro (script compartido)
(function () {
    const THEME_KEY = 'lpp_theme';

    function applyTheme(theme) {
        try {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(THEME_KEY, theme);
            updateToggleUI(theme);
        } catch (e) {
            console.error('Error aplicando tema:', e);
        }
    }

    function updateToggleUI(theme) {
        // Actualiza todos los toggles encontrados en la página
        const icons = document.querySelectorAll('#themeIcon');
        const labels = document.querySelectorAll('#themeLabel');
        const buttons = document.querySelectorAll('#themeToggle');
        icons.forEach(icon => {
            if (theme === 'light') icon.className = 'fas fa-sun';
            else icon.className = 'fas fa-moon';
        });
        labels.forEach(label => {
            if (theme === 'light') label.textContent = 'Claro';
            else label.textContent = 'Oscuro';
        });
        // aria-pressed para accesibilidad y estado visual
        buttons.forEach(btn => {
            btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
            // small visual class
            if (theme === 'light') btn.classList.add('is-light-theme'); else btn.classList.remove('is-light-theme');
        });
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next);
    }

    // Atajo de teclado: T para alternar (cuando no hay input enfocado)
    function onKey(e) {
        if (e.key.toLowerCase() === 't') {
            const active = document.activeElement;
            const tag = active && active.tagName ? active.tagName.toLowerCase() : '';
            if (tag === 'input' || tag === 'textarea' || active.isContentEditable) return; // evita interferir
            toggleTheme();
        }
    }

    // API pública
    window.setSiteTheme = applyTheme;
    window.toggleSiteTheme = toggleTheme;

    document.addEventListener('DOMContentLoaded', () => {
        // Conectar todos los botones que tengan id themeToggle
        const buttons = document.querySelectorAll('#themeToggle');
        buttons.forEach(btn => {
            btn.addEventListener('click', toggleTheme);
            // ensure accessible role
            btn.setAttribute('role', 'button');
            if (!btn.hasAttribute('aria-pressed')) btn.setAttribute('aria-pressed', 'false');
            btn.setAttribute('tabindex', '0');
            // keyboard activation
            btn.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    toggleTheme();
                }
            });
        });

        // Atajo global
        document.addEventListener('keydown', onKey);

        // Cargar preferencia: localStorage > prefers-color-scheme > oscuro
        let saved = null;
        try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
        if (!saved) {
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
                saved = 'light';
            } else {
                saved = 'dark';
            }
        }
        applyTheme(saved);
    });
})();
