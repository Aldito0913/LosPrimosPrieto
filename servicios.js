// ====== GESTIÓN DE CATÁLOGO DE SERVICIOS ======

// Data de catálogo de servicios
let serviciosDatos = [
    { id: 1, nombre: 'Desatasco de Tuberías', precio: 45.00, descripcion: 'Desobstrucción completa de tuberías dañadas o bloqueadas' },
    { id: 2, nombre: 'Limpieza de Tuberías', precio: 55.00, descripcion: 'Limpieza profunda y mantenimiento preventivo de sistemas' },
    { id: 3, nombre: 'Limpieza Alcantarillado', precio: 75.00, descripcion: 'Limpieza especializada de sistemas de alcantarillado' },
];

let serviciosActuales = [...serviciosDatos];

// Cargar servicios al iniciar
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosUsuario();
    cargarServicios();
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

// Cargar y mostrar servicios
function cargarServicios() {
    const tbody = document.getElementById('serviciosTable');
    tbody.innerHTML = '';

    if (serviciosActuales.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center py-5"><i class="fas fa-inbox"></i> No hay servicios registrados</td></tr>';
        return;
    }

    serviciosActuales.forEach(servicio => {
        const row = document.createElement('tr');
        row.className = 'fade-in';
        
        row.innerHTML = `
            <td><strong>#${servicio.id}</strong></td>
            <td><strong>${servicio.nombre}</strong></td>
            <td>$${servicio.precio.toFixed(2)}</td>
            <td>${servicio.descripcion}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editarServicio(${servicio.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarServicio(${servicio.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Filtrar servicios
function filtrarServicios() {
    const busqueda = document.getElementById('searchServicios').value.toLowerCase();

    serviciosActuales = serviciosDatos.filter(servicio => {
        const coincideNombre = servicio.nombre.toLowerCase().includes(busqueda) ||
                              servicio.descripcion.toLowerCase().includes(busqueda);
        return coincideNombre;
    });

    cargarServicios();
}

// Resetear filtros
function resetFiltros() {
    document.getElementById('searchServicios').value = '';
    document.getElementById('filterTipo').value = '';
    serviciosActuales = [...serviciosDatos];
    cargarServicios();
}

// Actualizar descripción según tipo de servicio
function actualizarDescripcion() {
    // No es necesario hacer nada aquí para el catálogo simple
}

// Guardar o actualizar servicio
function guardarServicio() {
    const id = document.getElementById('servicioId').value;
    const nombre = document.getElementById('nombre').value.trim();
    const precio = parseFloat(document.getElementById('precio').value);
    const descripcion = document.getElementById('descripcion').value.trim();

    if (!nombre || !precio || !descripcion) {
        showAlert('Por favor completa todos los campos requeridos', 'danger');
        return;
    }

    if (id) {
        // Actualizar servicio existente
        const servicio = serviciosDatos.find(s => s.id == id);
        if (servicio) {
            servicio.nombre = nombre;
            servicio.precio = precio;
            servicio.descripcion = descripcion;
            
            showAlert('Servicio actualizado correctamente', 'success');
        }
    } else {
        // Nuevo servicio
        const nuevoId = Math.max(...serviciosDatos.map(s => s.id), 0) + 1;
        const nuevoServicio = {
            id: nuevoId,
            nombre,
            precio,
            descripcion
        };
        
        serviciosDatos.push(nuevoServicio);
        showAlert('Servicio agregado correctamente', 'success');
    }

    // Actualizar vista
    serviciosActuales = [...serviciosDatos];
    cargarServicios();

    // Cerrar modal
    const modalElement = document.getElementById('servicioModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) modal.hide();
    
    // Limpiar formulario
    limpiarFormularioServicio();
}

// Editar servicio
function editarServicio(id) {
    const servicio = serviciosDatos.find(s => s.id == id);
    if (!servicio) return;

    document.getElementById('servicioId').value = id;
    document.getElementById('nombre').value = servicio.nombre;
    document.getElementById('precio').value = servicio.precio;
    document.getElementById('descripcion').value = servicio.descripcion;

    document.getElementById('servicioModalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Servicio';
    const modal = new bootstrap.Modal(document.getElementById('servicioModal'));
    modal.show();
}

// Eliminar servicio
function eliminarServicio(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar este servicio?')) return;

    serviciosDatos = serviciosDatos.filter(s => s.id != id);
    serviciosActuales = [...serviciosDatos];
    cargarServicios();
    
    showAlert('Servicio eliminado correctamente', 'success');
}

// Limpiar formulario
function limpiarFormularioServicio() {
    document.getElementById('servicioId').value = '';
    document.getElementById('servicioForm').reset();
    document.getElementById('servicioModalTitle').innerHTML = '<i class="fas fa-plus"></i> Nuevo Servicio';
}

// Exportar servicios a CSV
function exportarServicios() {
    if (serviciosActuales.length === 0) {
        showAlert('No hay servicios para exportar', 'warning');
        return;
    }

    let csv = 'ID,Nombre del Servicio,Precio,Descripción\n';
    serviciosActuales.forEach(servicio => {
        csv += `${servicio.id},"${servicio.nombre}","$${servicio.precio.toFixed(2)}","${servicio.descripcion}"\n`;
    });

    const elemento = document.createElement('a');
    elemento.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    elemento.setAttribute('download', `catalogo_servicios_${new Date().toISOString().split('T')[0]}.csv`);
    elemento.style.display = 'none';
    
    document.body.appendChild(elemento);
    elemento.click();
    document.body.removeChild(elemento);
    
    showAlert('Catálogo exportado correctamente', 'success');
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
    const modal = document.getElementById('servicioModal');
    
    // Limpiar al abrir modal para nuevo servicio
    modal.addEventListener('show.bs.modal', function(event) {
        const trigger = event.relatedTarget;
        if (!trigger || !trigger.getAttribute('onclick')?.includes('editarServicio')) {
            limpiarFormularioServicio();
        }
    });
    
    // Limpiar al cerrar
    modal.addEventListener('hidden.bs.modal', function() {
        limpiarFormularioServicio();
    });
});
