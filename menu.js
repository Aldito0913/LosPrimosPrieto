// Verificar sesión
document.addEventListener('DOMContentLoaded', function() {
    const user = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    
    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    // Cargar datos del usuario
    const userData = JSON.parse(user);
    document.getElementById('userName').textContent = userData.nombre;
    document.getElementById('userRole').textContent = userData.role.charAt(0).toUpperCase() + userData.role.slice(1);
});

// Navegar a diferentes módulos
function navigateTo(module) {
    const moduleMap = {
        'clientes': 'clientes.html',
        'servicios': 'servicios.html',
        'cotizaciones': 'cotizaciones.html',
        'facturas': 'facturas.html',
        'dashboard': 'dashboard.html'
    };

    if (moduleMap[module]) {
        window.location.href = moduleMap[module];
    } else {
        alert(`Módulo de ${module} será implementado pronto.`);
    }
}

// Cerrar sesión
function logout() {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
