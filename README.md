# Los Primos Prieto - Sistema de Gestión Empresarial

## 📋 Descripción General

Sistema integral de gestión empresarial para "Los Primos Prieto", especializado en servicios de plomería y limpieza. Incluye módulos para gestión de clientes, servicios, cotizaciones, facturas y un dashboard unificado.

## ✨ Características Principales

- **Gestión de Clientes**: Agregar, editar, eliminar y buscar clientes con toda su información
- **Catálogo de Servicios**: Gestión de servicios disponibles con precios y descripciones
- **Cotizaciones**: Crear y seguimiento de cotizaciones con estados (pendiente, aceptada, rechazada)
- **Facturas**: Generación de facturas con cálculo automático de IVA
- **Dashboard**: Panel de control con estadísticas y resumen de actividad
- **Tema Oscuro/Claro**: Cambio de tema con almacenamiento en localStorage
- **Responsivo**: Diseño adaptado para desktop, tablet y móvil
- **Exportación CSV**: Descarga de datos en formato CSV para análisis

## 📁 Estructura del Proyecto

```
Los-Primos-Prieto/
│
├── index.html           # Página de login
├── login.js             # Lógica de autenticación
│
├── menu.html            # Menú principal
├── menu.js              # Funciones del menú
├── menu.css             # Estilos del menú
│
├── dashboard.html       # Panel de control
├── dashboard.js         # Lógica del dashboard
├── dashboard.css        # Estilos del dashboard
│
├── clientes.html        # Gestión de clientes
├── clientes.js          # Lógica de clientes
├── clientes.css         # Estilos de clientes
│
├── servicios.html       # Catálogo de servicios
├── servicios.js         # Lógica de servicios
├── servicios.css        # Estilos de servicios
│
├── cotizaciones.html    # Gestión de cotizaciones
├── cotizaciones.js      # Lógica de cotizaciones
├── cotizaciones.css     # Estilos de cotizaciones
│
├── facturas.html        # Gestión de facturas
├── facturas.js          # Lógica de facturas
├── facturas.css         # Estilos de facturas
│
├── style.css            # Estilos globales
├── theme.css            # Variables de tema
├── theme.js             # Funciones de tema
├── navigation.js        # Funciones de navegación
│
└── README.md            # Este archivo
```

## 🚀 Cómo Usar

### 1. Acceso al Sistema

1. Abre `index.html` en tu navegador
2. Inicia sesión con las credenciales (el sistema incluye usuarios de demo)
3. Serás redirigido al menú principal

### 2. Navegación

Desde el menú principal, puedes acceder a:
- **Dashboard**: Ver estadísticas generales del negocio
- **Clientes**: Gestionar la base de datos de clientes
- **Servicios**: Ver y editar servicios disponibles
- **Cotizaciones**: Crear y seguimiento de cotizaciones
- **Facturas**: Generar y gestionar facturas

### 3. Módulo de Clientes

- **Agregar Cliente**: Click en "Nueva Cliente" y completar el formulario
- **Buscar**: Usa el campo de búsqueda para filtrar por nombre, teléfono o email
- **Editar**: Click en el botón de lápiz para editar información
- **Eliminar**: Click en el botón de papelera para eliminar (requiere confirmación)
- **Exportar**: Click en "Exportar CSV" para descargar los datos

### 4. Módulo de Servicios

- **Ver Servicios**: Tabla con nombre, precio y descripción de cada servicio
- **Agregar Servicio**: Click en "Nuevo Servicio" para agregar a catálogo
- **Editar/Eliminar**: Botones de acción en la tabla de servicios

### 5. Módulo de Cotizaciones

- **Nueva Cotización**: Ingresa cliente, descripción, monto y validez
- **Estados**: Pendiente → Aceptada o Rechazada
- **Filtrar**: Por estado (pendiente, aceptada, rechazada)
- **Exportar**: Descarga todas las cotizaciones en CSV

### 6. Módulo de Facturas

- **Nueva Factura**: Completa cliente, descripción, subtotal e IVA
- **Cálculo Automático**: El total se calcula automáticamente
- **Estados**: Pagada, Pendiente, Vencida
- **Búsqueda**: Busca por N° de factura, cliente o teléfono

### 7. Dashboard

- **Estadísticas**: Ver totales de clientes, cotizaciones, facturas
- **Último 3 Items**: Ve los últimos clientes, cotizaciones y facturas
- **Ingresos**: Total cobrado y pendiente de cobrar
- **Acceso Rápido**: Botones para navegar a otros módulos

## 🎨 Tema Oscuro/Claro

- Click en el icono de luna/sol en la topbar para cambiar tema
- Preferencia guardada en localStorage (persistente)
- Se aplica a todos los módulos automáticamente

## 🔐 Seguridad y Datos

- Los datos se almacenan en variables de JavaScript (localStorage para temas/usuario)
- Para producción, se recomienda conectar a base de datos real
- El login incluye validación de credenciales

## 📊 Datos de Demostración

El sistema incluye datos de ejemplo para:
- 4 clientes registrados
- 3 cotizaciones (en diferentes estados)
- 4 facturas (con varios estados de pago)
- 3 servicios en catálogo

## 📱 Responsividad

Diseño adaptado para:
- **Desktop**: Vista completa con todas las opciones
- **Tablet**: Layout optimizado (768px+)
- **Móvil**: Interfaz simplificada y optimizada (<576px)

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsivo con variables de tema
- **JavaScript Vanilla**: Sin dependencias externas excepto Bootstrap
- **Bootstrap 5.3.0**: Componentes y grid
- **Font Awesome 6.4.0**: Iconografía

## ⚙️ Funcionalidades Técnicas

### CRUD Completo
- Crear, Leer, Actualizar, Eliminar en todos los módulos

### Búsqueda y Filtrado
- Búsqueda en tiempo real
- Filtrado por estado/categoría
- Resultados destacados

### Exportación
- Descarga de datos en formato CSV
- Compatible con Excel y Google Sheets

### Almacenamiento Local
- localStorage para datos de usuario
- localStorage para preferencias de tema

### Modales
- Formularios en modales Bootstrap 5
- Validación antes de guardar
- Mensajes de confirmación

## 📝 Notas

- Los datos se pierden al cerrar/actualizar el navegador (usar localStorage persistente para mantener)
- Para desarrollo, usar servidor HTTP local (Live Server, http-server, etc.)
- Compatible con navegadores modernos (Chrome, Firefox, Safari, Edge)

## 👥 Estados de Cotizaciones

- **Pendiente**: Esperando respuesta del cliente
- **Aceptada**: Cliente aceptó la cotización
- **Rechazada**: Cliente rechazó la cotización

## 💳 Estados de Facturas

- **Pagada**: Factura completamente pagada
- **Pendiente**: Factura sin pagar (dentro de plazo)
- **Vencida**: Factura con plazo vencido, sin pagar

## 🎯 Flujo de Trabajo Recomendado

1. **Registro de Clientes** → Usa el módulo de Clientes
2. **Consulta de Cliente** → Crea Cotización con datos del cliente
3. **Seguimiento** → Marca estado de cotización (aceptada/rechazada)
4. **Facturación** → Genera Factura basada en cotización aceptada
5. **Análisis** → Revisa Dashboard para KPIs

## 🔄 Próximas Mejoras Sugeridas

- Integración con base de datos (MySQL, PostgreSQL, MongoDB)
- Sistema de autenticación segura (JWT)
- Reportes avanzados con gráficos
- Integración de correo (envío de cotizaciones/facturas)
- Cálculo de comisiones y ganancias
- Historial de cambios (auditoría)
- Backup automático de datos

---

**Versión**: 1.0  
**Última actualización**: Febrero 2026  
**Desarrollado para**: Los Primos Prieto
