// ====== GESTIÓN DE FACTURAS ======

// Data de facturas de demostración
let facturasDatos = [
    { id: 'F001-2026', cliente: 'Juan García', telefono: '2234-5678', descripcion: 'Desatasco de tubería - 02/20/2026', subtotal: 45.00, iva: 13, total: 50.85, fecha: '2026-02-20', vencimiento: '2026-03-20', estado: 'pagada', notas: 'Pagado en efectivo' },
    { id: 'F002-2026', cliente: 'María López', telefono: '7234-5678', descripcion: 'Limpieza profunda - 02/18/2026', subtotal: 75.00, iva: 13, total: 84.75, fecha: '2026-02-18', vencimiento: '2026-03-18', estado: 'pagada', notas: 'Transferencia' },
    { id: 'F003-2026', cliente: 'Pedro Martínez', telefono: '2345-6789', descripcion: 'Desatasco de alcantarilla - 02/15/2026', subtotal: 120.00, iva: 13, total: 135.60, fecha: '2026-02-15', vencimiento: '2026-03-15', estado: 'vencida', notas: 'Pendiente de pago' },
    { id: 'F004-2026', cliente: 'Ana Rodríguez', telefono: '7654-3210', descripcion: 'Limpieza preventiva - 02/22/2026', subtotal: 60.00, iva: 13, total: 67.80, fecha: '2026-02-22', vencimiento: '2026-03-22', estado: 'pendiente', notas: 'Por cobrar' },
];

let facturasActuales = [...facturasDatos];

// Cargar facturas al iniciar
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosUsuario();
    cargarFacturas();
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

// Calcular total con IVA
function calcularTotal() {
    const subtotal = parseFloat(document.getElementById('subtotal').value) || 0;
    const iva = parseFloat(document.getElementById('iva').value) || 0;
    const total = subtotal + (subtotal * iva / 100);
    document.getElementById('total').value = total.toFixed(2);
}

// Cargar y mostrar facturas
function cargarFacturas() {
    const tbody = document.getElementById('facturasTable');
    tbody.innerHTML = '';

    if (facturasActuales.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-5"><i class="fas fa-inbox"></i> No hay facturas registradas</td></tr>';
        return;
    }

    facturasActuales.forEach(factura => {
        const row = document.createElement('tr');
        row.className = 'fade-in';
        row.style.cursor = 'pointer';
        row.onclick = () => mostrarPreview(factura);
        
        const estadoClase = `estado-${factura.estado}`;
        const estadoTexto = factura.estado === 'pagada' ? '✓ Pagada' : factura.estado === 'pendiente' ? '⏳ Pendiente' : '⚠️ Vencida';
        
        row.innerHTML = `
            <td><strong>${factura.id}</strong></td>
            <td><strong>${factura.cliente}</strong></td>
            <td>$${factura.total.toFixed(2)}</td>
            <td>${new Date(factura.fecha).toLocaleDateString('es-SV')}</td>
            <td>${new Date(factura.vencimiento).toLocaleDateString('es-SV')}</td>
            <td><span class="badge ${estadoClase}">${estadoTexto}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="event.stopPropagation(); editarFactura('${factura.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="event.stopPropagation(); eliminarFactura('${factura.id}')" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Mostrar vista previa de factura
function mostrarPreview(factura) {
    const panel = document.getElementById('previewPanel');
    
    const html = `
        <div class="factura-preview">
            <div class="factura-header">
                <div class="factura-company">
                    <h1><i class="fas fa-pipe"></i> Los Primos Prieto</h1>
                    <p>Servicios de Plomería y Limpieza</p>
                    <p style="font-size: 0.8em; margin-top: 8px;">Tel: +503 2234-5678</p>
                </div>
                <div class="factura-number">
                    <h3>${factura.id}</h3>
                    <p style="font-size: 0.85em;">FACTURA</p>
                </div>
            </div>

            <div class="factura-info">
                <div class="factura-info-box">
                    <h4>CLIENTE</h4>
                    <p>${factura.cliente}</p>
                    <p style="font-size: 0.85em;">${factura.telefono}</p>
                </div>
                <div class="factura-info-box">
                    <h4>DATOS DE FACTURA</h4>
                    <p>Fecha: ${new Date(factura.fecha).toLocaleDateString('es-SV')}</p>
                    <p>Vencimiento: ${new Date(factura.vencimiento).toLocaleDateString('es-SV')}</p>
                </div>
            </div>

            <div class="factura-items">
                <table>
                    <thead>
                        <tr>
                            <th>DESCRIPCIÓN</th>
                            <th style="text-align: right;">MONTO</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>${factura.descripcion}</td>
                            <td style="text-align: right;">$${factura.subtotal.toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="factura-totales">
                <div class="factura-totales-box">
                    <div class="factura-totales-row">
                        <span>Subtotal:</span>
                        <strong>$${factura.subtotal.toFixed(2)}</strong>
                    </div>
                    <div class="factura-totales-row">
                        <span>IVA (${factura.iva}%):</span>
                        <strong>$${(factura.subtotal * factura.iva / 100).toFixed(2)}</strong>
                    </div>
                    <div class="factura-totales-row total">
                        <span>TOTAL:</span>
                        <strong>$${factura.total.toFixed(2)}</strong>
                    </div>
                </div>
            </div>

            <div class="factura-estado ${factura.estado}">
                ${factura.estado === 'pagada' ? '✓ PAGADA' : factura.estado === 'pendiente' ? '⏳ PENDIENTE DE PAGO' : '⚠️ VENCIDA'}
            </div>

            ${factura.notas ? `<div style="border-top: 1px solid #eee; padding-top: 15px; margin-top: 15px;"><strong>Notas:</strong><br>${factura.notas}</div>` : ''}

            <div class="preview-buttons">
                <button class="btn btn-sm btn-primary" onclick="editarFactura('${factura.id}')">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-sm btn-success" onclick="imprimirFactura('${factura.id}')">
                    <i class="fas fa-print"></i> Imprimir
                </button>
            </div>

            <div class="factura-footer">
                <p>Gracias por su negocio • Comprobante de factura © 2026</p>
            </div>
        </div>
    `;
    
    panel.innerHTML = html;
}

// Imprimir factura
function imprimirFactura(id) {
    const factura = facturasDatos.find(f => f.id === id);
    if (!factura) return;

    const ventana = window.open('', '', 'width=800,height=600');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
            <head>
                <title>Factura ${factura.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { border-bottom: 3px solid #28a745; padding-bottom: 20px; margin-bottom: 20px; }
                    .company { font-size: 24px; color: #28a745; font-weight: bold; }
                    .info { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th { background: #28a745; color: white; padding: 10px; text-align: left; }
                    td { padding: 10px; border-bottom: 1px solid #ddd; }
                    .totales { text-align: right; margin: 20px 0; }
                    .total-line { font-size: 18px; font-weight: bold; color: #28a745; }
                    .estado { margin: 20px 0; padding: 15px; text-align: center; border: 2px solid #28a745; color: #28a745; }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="company">Los Primos Prieto - Factura ${factura.id}</div>
                    <div>Servicios de Plomería y Limpieza</div>
                </div>
                <div class="info">
                    <div><strong>Cliente:</strong><br>${factura.cliente}<br>Tel: ${factura.telefono}</div>
                    <div><strong>Fecha:</strong> ${new Date(factura.fecha).toLocaleDateString('es-SV')}<br><strong>Vencimiento:</strong> ${new Date(factura.vencimiento).toLocaleDateString('es-SV')}</div>
                </div>
                <table>
                    <tr><th>Descripción</th><th style="text-align: right;">Monto</th></tr>
                    <tr><td>${factura.descripcion}</td><td style="text-align: right;">$${factura.subtotal.toFixed(2)}</td></tr>
                </table>
                <div class="totales">
                    <div>Subtotal: $${factura.subtotal.toFixed(2)}</div>
                    <div>IVA (${factura.iva}%): $${(factura.subtotal * factura.iva / 100).toFixed(2)}</div>
                    <div class="total-line">TOTAL: $${factura.total.toFixed(2)}</div>
                </div>
                <div class="estado">${factura.estado.toUpperCase()}</div>
                ${factura.notas ? `<div><strong>Notas:</strong> ${factura.notas}</div>` : ''}
            </body>
        </html>
    `);
    ventana.document.close();
    ventana.print();
}

// Mostrar estadísticas
function mostrarEstadisticas() {
    const totalFacturas = facturasDatos.length;
    const pagadas = facturasDatos.filter(f => f.estado === 'pagada').length;
    const pendientes = facturasDatos.filter(f => f.estado === 'pendiente' || f.estado === 'vencida').length;
    const totalIngresos = facturasDatos.filter(f => f.estado === 'pagada').reduce((sum, f) => sum + f.total, 0);
    const totalPendiente = facturasDatos.filter(f => f.estado === 'pendiente' || f.estado === 'vencida').reduce((sum, f) => sum + f.total, 0);

    alert(`
ESTADÍSTICAS DE FACTURAS
════════════════════════════
Total de Facturas: ${totalFacturas}
✓ Pagadas: ${pagadas}
⏳ Pendientes: ${pendientes}

INGRESOS
════════════════════════════
Ingresos Totales: $${totalIngresos.toFixed(2)}
Por Cobrar: $${totalPendiente.toFixed(2)}
    `);
}

// Filtrar facturas
function filtrarFacturas() {
    const busqueda = document.getElementById('searchFacturas').value.toLowerCase();
    const estado = document.getElementById('filterEstado').value;

    facturasActuales = facturasDatos.filter(factura => {
        const coincideNombre = factura.cliente.toLowerCase().includes(busqueda) ||
                              factura.id.toLowerCase().includes(busqueda) ||
                              factura.telefono.includes(busqueda);
        const coincideEstado = !estado || factura.estado === estado;
        return coincideNombre && coincideEstado;
    });

    cargarFacturas();
}

// Resetear filtros
function resetFiltros() {
    document.getElementById('searchFacturas').value = '';
    document.getElementById('filterEstado').value = '';
    facturasActuales = [...facturasDatos];
    cargarFacturas();
}

// Generar número de factura
function generarNumeroFactura() {
    const maxId = Math.max(...facturasDatos.map(f => parseInt(f.id.split('-')[0].substring(1))), 0);
    const nuevoNumero = (maxId + 1).toString().padStart(3, '0');
    return `F${nuevoNumero}-2026`;
}

// Guardar o actualizar factura
function guardarFactura() {
    const id = document.getElementById('facturaId').value;
    const cliente = document.getElementById('cliente').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();
    const subtotal = parseFloat(document.getElementById('subtotal').value);
    const iva = parseFloat(document.getElementById('iva').value) || 13;
    const fecha = document.getElementById('fecha').value;
    const vencimiento = document.getElementById('vencimiento').value;
    const estado = document.getElementById('estado').value;
    const notas = document.getElementById('notas').value.trim();
    const total = parseFloat(document.getElementById('total').value);

    if (!cliente || !descripcion || !subtotal || !fecha || !vencimiento) {
        showAlert('Por favor completa los campos requeridos', 'danger');
        return;
    }

    if (id) {
        const factura = facturasDatos.find(f => f.id === id);
        if (factura) {
            factura.cliente = cliente;
            factura.telefono = telefono;
            factura.descripcion = descripcion;
            factura.subtotal = subtotal;
            factura.iva = iva;
            factura.total = total;
            factura.fecha = fecha;
            factura.vencimiento = vencimiento;
            factura.estado = estado;
            factura.notas = notas;
            
            showAlert('Factura actualizada correctamente', 'success');
        }
    } else {
        const numeroFactura = generarNumeroFactura();
        const nuevaFactura = {
            id: numeroFactura,
            cliente,
            telefono,
            descripcion,
            subtotal,
            iva,
            total,
            fecha,
            vencimiento,
            estado,
            notas
        };
        
        facturasDatos.push(nuevaFactura);
        showAlert('Factura creada correctamente', 'success');
    }

    facturasActuales = [...facturasDatos];
    cargarFacturas();

    const modalElement = document.getElementById('facturaModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) modal.hide();
    
    limpiarFormularioFactura();
}

// Editar factura
function editarFactura(id) {
    const factura = facturasDatos.find(f => f.id === id);
    if (!factura) return;

    document.getElementById('facturaId').value = id;
    document.getElementById('cliente').value = factura.cliente;
    document.getElementById('telefono').value = factura.telefono;
    document.getElementById('descripcion').value = factura.descripcion;
    document.getElementById('subtotal').value = factura.subtotal;
    document.getElementById('iva').value = factura.iva;
    document.getElementById('total').value = factura.total;
    document.getElementById('fecha').value = factura.fecha;
    document.getElementById('vencimiento').value = factura.vencimiento;
    document.getElementById('estado').value = factura.estado;
    document.getElementById('notas').value = factura.notas || '';

    document.getElementById('facturaModalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Factura';
    const modal = new bootstrap.Modal(document.getElementById('facturaModal'));
    modal.show();
}

// Eliminar factura
function eliminarFactura(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar esta factura?')) return;

    facturasDatos = facturasDatos.filter(f => f.id !== id);
    facturasActuales = [...facturasDatos];
    cargarFacturas();
    
    showAlert('Factura eliminada correctamente', 'success');
}

// Limpiar formulario
function limpiarFormularioFactura() {
    document.getElementById('facturaId').value = '';
    document.getElementById('facturaForm').reset();
    document.getElementById('total').value = '';
    document.getElementById('facturaModalTitle').innerHTML = '<i class="fas fa-plus"></i> Nueva Factura';
    cargarFechaActual();
}

// Exportar facturas a CSV
function exportarFacturas() {
    if (facturasActuales.length === 0) {
        showAlert('No hay facturas para exportar', 'warning');
        return;
    }

    let csv = 'N° Factura,Cliente,Descripción,Subtotal,IVA,Total,Fecha,Vencimiento,Estado\n';
    facturasActuales.forEach(factura => {
        csv += `${factura.id},"${factura.cliente}","${factura.descripcion}","$${factura.subtotal.toFixed(2)}","${factura.iva}%","$${factura.total.toFixed(2)}","${factura.fecha}","${factura.vencimiento}","${factura.estado}"\n`;
    });

    const elemento = document.createElement('a');
    elemento.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    elemento.setAttribute('download', `facturas_${new Date().toISOString().split('T')[0]}.csv`);
    elemento.style.display = 'none';
    
    document.body.appendChild(elemento);
    elemento.click();
    document.body.removeChild(elemento);
    
    showAlert('Facturas exportadas correctamente', 'success');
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
    const modal = document.getElementById('facturaModal');
    
    modal.addEventListener('show.bs.modal', function(event) {
        const trigger = event.relatedTarget;
        if (!trigger || !trigger.getAttribute('onclick')?.includes('editarFactura')) {
            limpiarFormularioFactura();
        }
    });
    
    modal.addEventListener('hidden.bs.modal', function() {
        limpiarFormularioFactura();
    });
});
