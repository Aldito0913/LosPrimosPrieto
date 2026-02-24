// ====== GESTIÓN DE COTIZACIONES ======

// Data de cotizaciones de demostración
let cotizacionesDatos = [
    { id: 1, cliente: 'Juan García', telefono: '2234-5678', descripcion: 'Desatasco de tubería principal en cocina', monto: 45.00, fecha: '2026-02-20', validez: 30, estado: 'pendiente', notas: 'Cotización 1' },
    { id: 2, cliente: 'María López', telefono: '7234-5678', descripcion: 'Limpieza profunda de sistema de tuberías', monto: 85.00, fecha: '2026-02-18', validez: 30, estado: 'aceptada', notas: 'Cliente VIP' },
    { id: 3, cliente: 'Pedro Martínez', telefono: '2345-6789', descripcion: 'Desatasco de alcantarilla general', monto: 120.00, fecha: '2026-02-15', validez: 15, estado: 'rechazada', notas: 'Presupuesto muy alto' },
    { id: 4, cliente: 'Ana Rodríguez', telefono: '7654-3210', descripcion: 'Limpieza preventiva de tuberías', monto: 60.00, fecha: '2026-02-22', validez: 30, estado: 'pendiente', notas: 'Espera respuesta' },
];

let cotizacionesActuales = [...cotizacionesDatos];

// Cargar cotizaciones al iniciar
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosUsuario();
    cargarCotizaciones();
    cargarFechaActual();
});

// Cargar datos del usuario
function cargarDatosUsuario() {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser'));
        if (user) {
            document.getElementById('userNameTop').textContent = user.nombre || 'Usuario';
            document.getElementById('userRoleTop').textContent = user.role || 'Sin rol';
        }
    } catch (e) { /* ignore */ }
}

// Cargar fecha actual
function cargarFechaActual() {
    const input = document.getElementById('fecha');
    if(input) {
        input.valueAsDate = new Date();
    }
}

// Cargar y mostrar cotizaciones
function cargarCotizaciones() {
    const tbody = document.getElementById('cotizacionesTable');
    tbody.innerHTML = '';

    if (cotizacionesActuales.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-5"><i class="fas fa-inbox"></i> No hay cotizaciones registradas</td></tr>';
        return;
    }

    cotizacionesActuales.forEach(cotizacion => {
        const row = document.createElement('tr');
        row.className = 'fade-in';
        
        const fechaVencimiento = new Date(cotizacion.fecha);
        fechaVencimiento.setDate(fechaVencimiento.getDate() + cotizacion.validez);
        const hoy = new Date();
        const vencida = fechaVencimiento < hoy && cotizacion.estado === 'pendiente' ? ' (Vencida)' : '';
        
        const estadoClase = `estado-${cotizacion.estado}`;
        const estadoTexto = cotizacion.estado.charAt(0).toUpperCase() + cotizacion.estado.slice(1) + vencida;
        
        row.innerHTML = `
            <td><strong>#${cotizacion.id}</strong></td>
            <td><strong>${cotizacion.cliente}</strong></td>
            <td>${cotizacion.descripcion.substring(0, 40)}...</td>
            <td>$${cotizacion.monto.toFixed(2)}</td>
            <td>${new Date(cotizacion.fecha).toLocaleDateString('es-SV')}</td>
            <td>${cotizacion.validez} días</td>
            <td><span class="badge ${estadoClase}">${estadoTexto}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editarCotizacion(${cotizacion.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarCotizacion(${cotizacion.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Filtrar cotizaciones
function filtrarCotizaciones() {
    const busqueda = document.getElementById('searchCotizaciones').value.toLowerCase();
    const estado = document.getElementById('filterEstado').value;

    cotizacionesActuales = cotizacionesDatos.filter(cotizacion => {
        const coincideNombre = cotizacion.cliente.toLowerCase().includes(busqueda) ||
                              cotizacion.descripcion.toLowerCase().includes(busqueda) ||
                              cotizacion.telefono.includes(busqueda);
        const coincideEstado = !estado || cotizacion.estado === estado;
        return coincideNombre && coincideEstado;
    });

    cargarCotizaciones();
}

// Resetear filtros
function resetFiltros() {
    document.getElementById('searchCotizaciones').value = '';
    document.getElementById('filterEstado').value = '';
    cotizacionesActuales = [...cotizacionesDatos];
    cargarCotizaciones();
}

// Guardar o actualizar cotización
function guardarCotizacion() {
    const id = document.getElementById('cotizacionId').value;
    const cliente = document.getElementById('cliente').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();
    const monto = parseFloat(document.getElementById('monto').value);
    const fecha = document.getElementById('fecha').value;
    const validez = parseInt(document.getElementById('validez').value) || 30;
    const estado = document.getElementById('estado').value;
    const notas = document.getElementById('notas').value.trim();

    if (!cliente || !descripcion || !monto || !fecha) {
        showAlert('Por favor completa los campos requeridos', 'danger');
        return;
    }

    if (id) {
        const cotizacion = cotizacionesDatos.find(c => c.id == id);
        if (cotizacion) {
            cotizacion.cliente = cliente;
            cotizacion.telefono = telefono;
            cotizacion.descripcion = descripcion;
            cotizacion.monto = monto;
            cotizacion.fecha = fecha;
            cotizacion.validez = validez;
            cotizacion.estado = estado;
            cotizacion.notas = notas;
            
            showAlert('Cotización actualizada correctamente', 'success');
        }
    } else {
        const nuevoId = Math.max(...cotizacionesDatos.map(c => c.id), 0) + 1;
        const nuevaCotizacion = {
            id: nuevoId,
            cliente,
            telefono,
            descripcion,
            monto,
            fecha,
            validez,
            estado,
            notas
        };
        
        cotizacionesDatos.push(nuevaCotizacion);
        showAlert('Cotización agregada correctamente', 'success');
    }

    cotizacionesActuales = [...cotizacionesDatos];
    cargarCotizaciones();

    const modalElement = document.getElementById('cotizacionModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) modal.hide();
    
    limpiarFormularioCotizacion();
}

// Editar cotización
function editarCotizacion(id) {
    const cotizacion = cotizacionesDatos.find(c => c.id == id);
    if (!cotizacion) return;

    document.getElementById('cotizacionId').value = id;
    document.getElementById('cliente').value = cotizacion.cliente;
    document.getElementById('telefono').value = cotizacion.telefono;
    document.getElementById('descripcion').value = cotizacion.descripcion;
    document.getElementById('monto').value = cotizacion.monto;
    document.getElementById('fecha').value = cotizacion.fecha;
    document.getElementById('validez').value = cotizacion.validez;
    document.getElementById('estado').value = cotizacion.estado;
    document.getElementById('notas').value = cotizacion.notas || '';

    document.getElementById('cotizacionModalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Cotización';
    const modal = new bootstrap.Modal(document.getElementById('cotizacionModal'));
    modal.show();
}

// Eliminar cotización
function eliminarCotizacion(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar esta cotización?')) return;

    cotizacionesDatos = cotizacionesDatos.filter(c => c.id != id);
    cotizacionesActuales = [...cotizacionesDatos];
    cargarCotizaciones();
    
    showAlert('Cotización eliminada correctamente', 'success');
}

// Limpiar formulario
function limpiarFormularioCotizacion() {
    document.getElementById('cotizacionId').value = '';
    document.getElementById('cotizacionForm').reset();
    document.getElementById('cotizacionModalTitle').innerHTML = '<i class="fas fa-plus"></i> Nueva Cotización';
    cargarFechaActual();
}

// Exportar cotizaciones a CSV
function exportarCotizaciones() {
    if (cotizacionesActuales.length === 0) {
        showAlert('No hay cotizaciones para exportar', 'warning');
        return;
    }

    let csv = 'ID,Cliente,Teléfono,Descripción,Monto,Fecha,Validez,Estado\n';
    cotizacionesActuales.forEach(cotizacion => {
        csv += `${cotizacion.id},"${cotizacion.cliente}","${cotizacion.telefono}","${cotizacion.descripcion}","$${cotizacion.monto.toFixed(2)}","${cotizacion.fecha}","${cotizacion.validez} días","${cotizacion.estado}"\n`;
    });

    const elemento = document.createElement('a');
    elemento.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    elemento.setAttribute('download', `cotizaciones_${new Date().toISOString().split('T')[0]}.csv`);
    elemento.style.display = 'none';
    
    document.body.appendChild(elemento);
    elemento.click();
    document.body.removeChild(elemento);
    
    showAlert('Cotizaciones exportadas correctamente', 'success');
}

// Mostrar alerta
function showAlert(mensaje, tipo) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${tipo === 'success' ? 'success' : tipo === 'danger' ? 'danger' : 'warning'} fade-in`;
    alertDiv.innerHTML = `
        <i class="fas fa-${tipo === 'success' ? 'check-circle' : tipo === 'danger' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${mensaje}</span>
    `;
    
    const container = document.querySelector('.container-fluid');
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => alertDiv.remove(), 4000);
}

// Limpiar formulario al abrir modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('cotizacionModal');
    
    modal.addEventListener('show.bs.modal', function(event) {
        const trigger = event.relatedTarget;
        if (!trigger || !trigger.getAttribute('onclick')?.includes('editarCotizacion')) {
            limpiarFormularioCotizacion();
        }
    });
    
    modal.addEventListener('hidden.bs.modal', function() {
        limpiarFormularioCotizacion();
    });
});
