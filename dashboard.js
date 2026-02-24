// ====== DASHBOARD - AGREGADOR DE DATOS ======

// Datos de demostración
const clientesDatos = [
    { id: 1, nombre: 'Juan García', telefono: '2234-5678', email: 'juan@email.com', puesto: 'Propietario', empresa: 'García & Cía' },
    { id: 2, nombre: 'María López', telefono: '7234-5678', email: 'maria@email.com', puesto: 'Gerenta', empresa: 'López Services' },
    { id: 3, nombre: 'Pedro Martínez', telefono: '2345-6789', email: 'pedro@email.com', puesto: 'Dueño', empresa: 'Martínez Construcción' },
    { id: 4, nombre: 'Ana Rodríguez', telefono: '7654-3210', email: 'ana@email.com', puesto: 'Administradora', empresa: 'Rodríguez & Co' },
];

const cotizacionesDatos = [
    { id: 'C001-2026', cliente: 'Juan García', telefono: '2234-5678', descripcion: 'Desatasco de tubería', monto: 45.00, fecha: '2026-02-20', validez: 30, estado: 'aceptada', notas: 'Trabajo realizado' },
    { id: 'C002-2026', cliente: 'María López', telefono: '7234-5678', descripcion: 'Limpieza profunda', monto: 75.00, fecha: '2026-02-18', validez: 30, estado: 'aceptada', notas: 'Aprobada' },
    { id: 'C003-2026', cliente: 'Pedro Martínez', telefono: '2345-6789', descripcion: 'Desatasco de alcantarilla', monto: 120.00, fecha: '2026-02-15', validez: 30, estado: 'pendiente', notas: 'En revisión' },
    { id: 'C004-2026', cliente: 'Ana Rodríguez', telefono: '7654-3210', descripcion: 'Limpieza preventiva', monto: 60.00, fecha: '2026-02-22', validez: 30, estado: 'pendiente', notas: 'Pend. respuesta' },
];

const facturasDatos = [
    { id: 'F001-2026', cliente: 'Juan García', telefono: '2234-5678', descripcion: 'Desatasco de tubería - 02/20/2026', subtotal: 45.00, iva: 13, total: 50.85, fecha: '2026-02-20', vencimiento: '2026-03-20', estado: 'pagada', notas: 'Pagado en efectivo' },
    { id: 'F002-2026', cliente: 'María López', telefono: '7234-5678', descripcion: 'Limpieza profunda - 02/18/2026', subtotal: 75.00, iva: 13, total: 84.75, fecha: '2026-02-18', vencimiento: '2026-03-18', estado: 'pagada', notas: 'Transferencia' },
    { id: 'F003-2026', cliente: 'Pedro Martínez', telefono: '2345-6789', descripcion: 'Desatasco de alcantarilla - 02/15/2026', subtotal: 120.00, iva: 13, total: 135.60, fecha: '2026-02-15', vencimiento: '2026-03-15', estado: 'vencida', notas: 'Pendiente de pago' },
    { id: 'F004-2026', cliente: 'Ana Rodríguez', telefono: '7654-3210', descripcion: 'Limpieza preventiva - 02/22/2026', subtotal: 60.00, iva: 13, total: 67.80, fecha: '2026-02-22', vencimiento: '2026-03-22', estado: 'pendiente', notas: 'Por cobrar' },
];

const serviciosDatos = [
    { id: 1, nombre: 'Desatasco de Tuberías', precio: 45.00, descripcion: 'Destaponamiento de tuberías y drenajes' },
    { id: 2, nombre: 'Limpieza General', precio: 55.00, descripcion: 'Limpieza profunda de espacios interiores' },
    { id: 3, nombre: 'Servicio de Alcantarillado', precio: 75.00, descripcion: 'Reparación y mantenimiento de alcantarillas' },
];

// Cargar datos al iniciar
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosUsuario();
    cargarFechaActual();
    calcularEstadisticas();
    cargarActividades();
});

// Cargar datos del usuario
function cargarDatosUsuario() {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser'));
        if (user) {
            document.getElementById('userNameTop').textContent = user.nombre || 'Usuario';
            document.getElementById('userRoleTop').textContent = user.role || 'Gerente';
        }
    } catch (e) { /* ignore */ }
}

// Cargar fecha actual
function cargarFechaActual() {
    const fecha = new Date();
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const fechaFormato = fecha.toLocaleDateString('es-SV', opciones);
    document.getElementById('fechaActual').textContent = fechaFormato.charAt(0).toUpperCase() + fechaFormato.slice(1);
}

// Calcular todas las estadísticas
function calcularEstadisticas() {
    // Total de clientes
    document.getElementById('totalClientes').textContent = clientesDatos.length;
    
    // Total de cotizaciones
    document.getElementById('totalCotizaciones').textContent = cotizacionesDatos.length;
    
    // Cotizaciones pendientes
    const cotizPendientes = cotizacionesDatos.filter(c => c.estado === 'pendiente').length;
    document.getElementById('cotizacionesPendientes').textContent = cotizPendientes;
    
    // Cotizaciones aceptadas
    const cotizAceptadas = cotizacionesDatos.filter(c => c.estado === 'aceptada').length;
    document.getElementById('cotizacionesAceptadas').textContent = cotizAceptadas;
    
    // Facturas vencidas
    const facturasVencidas = facturasDatos.filter(f => f.estado === 'vencida').length;
    document.getElementById('facturasVencidas').textContent = facturasVencidas;
    
    // Total de servicios
    document.getElementById('totalServicios').textContent = serviciosDatos.length;
    
    // Ingresos totales (facturas pagadas)
    const ingresosTotales = facturasDatos
        .filter(f => f.estado === 'pagada')
        .reduce((suma, f) => suma + f.total, 0);
    document.getElementById('ingresosTotales').textContent = '$' + ingresosTotales.toFixed(2);
    
    // Montos pendientes (facturas pendientes + vencidas)
    const montosPendientes = facturasDatos
        .filter(f => f.estado === 'pendiente' || f.estado === 'vencida')
        .reduce((suma, f) => suma + f.total, 0);
    document.getElementById('montosPendientes').textContent = '$' + montosPendientes.toFixed(2);
}

// Cargar actividades recientes
function cargarActividades() {
    cargarUltimosClientes();
    cargarUltimasCotizaciones();
    cargarFacturasPendientes();
    cargarServicios();
}

// Últimos clientes
function cargarUltimosClientes() {
    const ultimos = clientesDatos.slice(-3).reverse();
    const tbody = document.getElementById('ultimosClientes');
    
    if (ultimos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted py-3">No hay clientes</td></tr>';
        return;
    }
    
    tbody.innerHTML = ultimos.map(cliente => `
        <tr>
            <td><strong>${cliente.nombre}</strong></td>
            <td>${cliente.telefono}</td>
            <td>${cliente.email}</td>
        </tr>
    `).join('');
}

// Últimas cotizaciones
function cargarUltimasCotizaciones() {
    const ultimas = cotizacionesDatos.slice(-3).reverse();
    const tbody = document.getElementById('ultimasCotizaciones');
    
    if (ultimas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-3">No hay cotizaciones</td></tr>';
        return;
    }
    
    tbody.innerHTML = ultimas.map(cotizacion => {
        const estadoClase = `estado-${cotizacion.estado}`;
        const estadoText = cotizacion.estado.charAt(0).toUpperCase() + cotizacion.estado.slice(1);
        return `
            <tr>
                <td><strong>${cotizacion.id}</strong></td>
                <td>${cotizacion.cliente}</td>
                <td>$${cotizacion.monto.toFixed(2)}</td>
                <td><span class="badge ${estadoClase}">${estadoText}</span></td>
            </tr>
        `;
    }).join('');
}

// Facturas pendientes
function cargarFacturasPendientes() {
    const pendientes = facturasDatos.filter(f => f.estado === 'pendiente' || f.estado === 'vencida');
    const tbody = document.getElementById('facturasPendientes');
    
    if (pendientes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-3">No hay facturas pendientes</td></tr>';
        return;
    }
    
    tbody.innerHTML = pendientes.map(factura => {
        const estadoClase = `estado-${factura.estado}`;
        const estadoText = factura.estado === 'vencida' ? 'Vencida' : 'Pendiente';
        return `
            <tr>
                <td><strong>${factura.id}</strong></td>
                <td>${factura.cliente}</td>
                <td>$${factura.total.toFixed(2)}</td>
                <td><span class="badge ${estadoClase}">${estadoText}</span></td>
            </tr>
        `;
    }).join('');
}

// Servicios disponibles
function cargarServicios() {
    const tbody = document.getElementById('serviciosTabla');
    
    if (serviciosDatos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted py-3">No hay servicios</td></tr>';
        return;
    }
    
    tbody.innerHTML = serviciosDatos.map(servicio => `
        <tr>
            <td><strong>${servicio.nombre}</strong></td>
            <td>$${servicio.precio.toFixed(2)}</td>
            <td>${servicio.descripcion}</td>
        </tr>
    `).join('');
}

// Toggle del tema (oscuro/claro)
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Actualizar icono
    const themeIcon = document.getElementById('themeIcon');
    if (newTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Inicializar tema al cargar
window.addEventListener('load', function() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const themeIcon = document.getElementById('themeIcon');
    if (savedTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});
