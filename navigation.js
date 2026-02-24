// Navegación con animaciones de entrada/salida y manejo de logout
(function(){
    // Crear overlay para transiciones
    const overlay = document.createElement('div');
    overlay.className = 'page-overlay';
    function initOverlay(){
        if (!document.body) return;
        document.body.appendChild(overlay);
        // Entrada suave
        requestAnimationFrame(() => {
            // allow CSS to pick the initial state
            setTimeout(() => document.body.classList.add('page-loaded'), 20);
        });
    }

    if (document.readyState === 'loading'){
        document.addEventListener('DOMContentLoaded', initOverlay);
    } else {
        // DOMContentLoaded already fired
        initOverlay();
    }

    // Crear backdrop para el sidebar (mobile)
    const backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    if (document.body) document.body.appendChild(backdrop);

    // Toggle para sidebar (si existe botón con id sidebarToggle)
    function setupSidebarToggle(){
        const toggle = document.getElementById('sidebarToggle');
        if (!toggle) return;
        toggle.addEventListener('click', function(e){
            e.preventDefault();
            // en pantallas pequeñas abrimos como overlay
            if (window.innerWidth < 992){
                document.body.classList.toggle('sidebar-open');
            } else {
                // en escritorio colapsamos
                document.body.classList.toggle('sidebar-collapsed');
            }
        });
    }

    // Cerrar sidebar al hacer click en backdrop
    backdrop.addEventListener('click', function(){
        document.body.classList.remove('sidebar-open');
    });

    // Inicializar toggle si el DOM ya está listo
    if (document.readyState === 'loading'){
        document.addEventListener('DOMContentLoaded', setupSidebarToggle);
    } else {
        setupSidebarToggle();
    }

    // Función que realiza la navegación con animación
    function navigateTo(href, { logout = false } = {}){
        // Si es logout, limpiar storage
        if (logout){
            try { localStorage.removeItem('currentUser'); sessionStorage.removeItem('currentUser'); } catch(e){}
            // pequeño flash rojo
            overlay.style.background = 'radial-gradient(circle at 50% 30%, rgba(220,53,69,0.12), transparent 30%), rgba(0,0,0,0.6)';
        } else {
            overlay.style.background = 'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.02), transparent 30%), rgba(0,0,0,0.45)';
        }

        // Trigger exit animation
        document.body.classList.add('page-leaving');
        overlay.classList.add('visible');

        // esperar la duración de la animación antes de cambiar de página
        const delay = 420;
        setTimeout(() => {
            window.location.href = href;
        }, delay);
    }

    // Capturar clicks en enlaces internos
    document.addEventListener('click', function(e){
        const a = e.target.closest('a');
        if (!a) return;
        const href = a.getAttribute('href');
        if (!href) return;
        // Ignorar enlaces externos, anclas y objetos especiales
        if (href.startsWith('http') && !href.startsWith(location.origin)) return;
        if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
        if (a.target && a.target !== '_self') return;

        // Manejar normalmente si es el mismo documento
        // Prevenir navegación inmediata
        e.preventDefault();

        // Si es el botón de logout, realizar limpieza y animación
        if (a.classList.contains('logout-btn')){
            navigateTo(href, { logout: true });
            return;
        }

        // Navegar con animación
        // Si estamos en modo mobile con sidebar abierto, cerrarlo primero
        if (document.body.classList.contains('sidebar-open')){
            document.body.classList.remove('sidebar-open');
        }
        navigateTo(href, { logout: false });
    });

    // Permitir también iniciar salida por JS (ex: botones)
    window.appNavigate = navigateTo;
})();
