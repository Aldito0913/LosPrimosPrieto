// ====== GESTIÓN DE CLIENTES ======

// Data de clientes de demostración
let clientesDatos = [
    { id: 1, nombre: 'Juan García', documento: '12345678-9', telefono: '2234-5678', email: 'juan@example.com', direccion: 'Calle 1 #123', ciudad: 'San Salvador', tipo: 'regular', fechaRegistro: '2026-01-15', ultimoServicio: '2026-02-01', notas: 'Cliente de largo plazo' },
    { id: 2, nombre: 'María López', documento: '87654321-0', telefono: '7234-5678', email: 'maria@example.com', direccion: 'Calle 2 #456', ciudad: 'San Salvador', tipo: 'vip', fechaRegistro: '2025-06-20', ultimoServicio: '2026-02-10', notas: 'Requiere atención especial' },
    { id: 3, nombre: 'Pedro Martínez', documento: '11223344-5', telefono: '2345-6789', email: 'pedro@example.com', direccion: 'Calle 3 #789', ciudad: 'San Salvador', tipo: 'nuevo', fechaRegistro: '2026-02-01', ultimoServicio: null, notas: 'Primer contacto' },
    { id: 4, nombre: 'Ana Rodríguez', documento: '55667788-9', telefono: '7654-3210', email: 'ana@example.com', direccion: 'Calle 4 #101', ciudad: 'San Salvador', tipo: 'vip', fechaRegistro: '2025-03-10', ultimoServicio: '2026-01-25', notas: 'VIP desde hace un año' },
];

let clientesActuales = [...clientesDatos];

// Cargar clientes al iniciar
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosUsuario();
    cargarClientes();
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

// Cargar fecha actual en formulario
function cargarFechaActual() {
    const input = document.getElementById('fechaRegistro');
    if(input) {
        input.valueAsDate = new Date();
    }
}

// Cargar y mostrar clientes
function cargarClientes() {
    const tbody = document.getElementById('clientesTable');
    tbody.innerHTML = '';

    if (clientesActuales.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-5"><i class="fas fa-inbox"></i> No hay clientes registrados</td></tr>';
        return;
    }

    clientesActuales.forEach(cliente => {
        const row = document.createElement('tr');
        row.className = 'fade-in';
        
        const badgeClase = cliente.tipo === 'vip' ? 'bg-warning' : cliente.tipo === 'nuevo' ? 'bg-info' : 'bg-success';
        const ultimoServicio = cliente.ultimoServicio ? new Date(cliente.ultimoServicio).toLocaleDateString('es-SV') : 'Sin servicio';
        
        row.innerHTML = `
            <td><strong>#${cliente.id}</strong></td>
            <td><strong>${cliente.nombre}</strong></td>
            <td>${cliente.telefono}</td>
            <td>${cliente.email}</td>
            <td>${cliente.direccion}</td>
            <td><span class="badge ${badgeClase}">${cliente.tipo.toUpperCase()}</span></td>
            <td>${ultimoServicio}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editarCliente(${cliente.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarCliente(${cliente.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Filtrar clientes
function filtrarClientes() {
    const busqueda = document.getElementById('searchClientes').value.toLowerCase();
    const tipo = document.getElementById('filterTipo').value;

    clientesActuales = clientesDatos.filter(cliente => {
        const coincideNombre = cliente.nombre.toLowerCase().includes(busqueda) ||
                              cliente.telefono.includes(busqueda) ||
                              cliente.email.toLowerCase().includes(busqueda);
        const coincideTipo = !tipo || cliente.tipo === tipo;
        return coincideNombre && coincideTipo;
    });

    cargarClientes();
}

// Resetear filtros
function resetFiltros() {
    document.getElementById('searchClientes').value = '';
    document.getElementById('filterTipo').value = '';
    clientesActuales = [...clientesDatos];
    cargarClientes();
}

// Guardar o actualizar cliente
function guardarCliente() {
    const id = document.getElementById('clienteId').value;
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const tipo = document.getElementById('tipo').value;
    const documento = document.getElementById('documento').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const ciudad = document.getElementById('ciudad').value.trim();
    const fechaRegistro = document.getElementById('fechaRegistro').value;
    const notas = document.getElementById('notas').value.trim();

    if (!nombre || !telefono) {
        showAlert('Por favor completa los campos requeridos (Nombre y Teléfono)', 'danger');
        return;
    }

    if (id) {
        // Actualizar cliente existente
        const cliente = clientesDatos.find(c => c.id == id);
        if (cliente) {
            cliente.nombre = nombre;
            cliente.telefono = telefono;
            cliente.email = email;
            cliente.documento = documento;
            cliente.direccion = direccion;
            cliente.ciudad = ciudad || 'San Salvador';
            cliente.tipo = tipo;
            cliente.fechaRegistro = fechaRegistro;
            cliente.notas = notas;
            
            showAlert('Cliente actualizado correctamente', 'success');
        }
    } else {
        // Nuevo cliente
        const nuevoId = Math.max(...clientesDatos.map(c => c.id), 0) + 1;
        const nuevoCliente = {
            id: nuevoId,
            nombre,
            telefono,
            email,
            documento,
            direccion,
            ciudad: ciudad || 'San Salvador',
            tipo,
            fechaRegistro,
            ultimoServicio: null,
            notas
        };
        
        clientesDatos.push(nuevoCliente);
        showAlert('Cliente agregado correctamente', 'success');
    }

    // Actualizar vista
    clientesActuales = [...clientesDatos];
    cargarClientes();

    // Cerrar modal
    const modalElement = document.getElementById('clienteModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) modal.hide();
    
    // Limpiar formulario
    limpiarFormularioCliente();
}

// Editar cliente
function editarCliente(id) {
    const cliente = clientesDatos.find(c => c.id == id);
    if (!cliente) return;

    document.getElementById('clienteId').value = id;
    document.getElementById('nombre').value = cliente.nombre;
    document.getElementById('documento').value = cliente.documento || '';
    document.getElementById('telefono').value = cliente.telefono;
    document.getElementById('email').value = cliente.email;
    document.getElementById('direccion').value = cliente.direccion;
    document.getElementById('ciudad').value = cliente.ciudad;
    document.getElementById('tipo').value = cliente.tipo;
    document.getElementById('fechaRegistro').value = cliente.fechaRegistro;
    document.getElementById('notas').value = cliente.notas || '';

    document.getElementById('clienteModalTitle').innerHTML = '<i class="fas fa-user-edit"></i> Editar Cliente';
    const modal = new bootstrap.Modal(document.getElementById('clienteModal'));
    modal.show();
}

// Eliminar cliente
function eliminarCliente(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar este cliente?')) return;

    clientesDatos = clientesDatos.filter(c => c.id != id);
    clientesActuales = [...clientesDatos];
    cargarClientes();
    
    showAlert('Cliente eliminado correctamente', 'success');
}

// Limpiar formulario
function limpiarFormularioCliente() {
    document.getElementById('clienteId').value = '';
    document.getElementById('clienteForm').reset();
    document.getElementById('clienteModalTitle').innerHTML = '<i class="fas fa-user-plus"></i> Nuevo Cliente';
    cargarFechaActual();
}

// Exportar clientes a CSV
function exportarClientes() {
    if (clientesActuales.length === 0) {
        showAlert('No hay clientes para exportar', 'warning');
        return;
    }

    let csv = 'ID,Nombre,Documento,Teléfono,Email,Dirección,Tipo,Fecha Registro,Último Servicio\n';
    clientesActuales.forEach(cliente => {
        const ultimoServicio = cliente.ultimoServicio || 'Sin servicio';
        csv += `${cliente.id},"${cliente.nombre}","${cliente.documento || ''}","${cliente.telefono}","${cliente.email}","${cliente.direccion}","${cliente.tipo}","${cliente.fechaRegistro}","${ultimoServicio}"\n`;
    });

    const elemento = document.createElement('a');
    elemento.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    elemento.setAttribute('download', `clientes_${new Date().toISOString().split('T')[0]}.csv`);
    elemento.style.display = 'none';
    
    document.body.appendChild(elemento);
    elemento.click();
    document.body.removeChild(elemento);
    
    showAlert('Clientes exportados correctamente', 'success');
}

// Logout
function logout() {
    if (!confirm('¿Deseas cerrar sesión?')) return;
    
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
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
    const modal = document.getElementById('clienteModal');
    
    // Limpiar al abrir modal para nuevo cliente (desde el botón Nueva Cliente)
    modal.addEventListener('show.bs.modal', function(event) {
        // Si viene del botón, no del edit, limpiar
        const trigger = event.relatedTarget;
        if (!trigger || !trigger.getAttribute('onclick')?.includes('editarCliente')) {
            limpiarFormularioCliente();
        }
    });
    
    // Limpiar al cerrar
    modal.addEventListener('hidden.bs.modal', function() {
        limpiarFormularioCliente();
    });
});

