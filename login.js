// Usuarios demo para el sistema
const USUARIOS = [
    { username: 'admin', password: 'admin123', nombre: 'Administrador', role: 'admin' },
    { username: 'tecnico', password: 'tecnico123', nombre: 'Técnico', role: 'tecnico' },
    { username: 'ventas', password: 'ventas123', nombre: 'Ventas', role: 'ventas' }
];

// Verificar sesión al cargar
document.addEventListener('DOMContentLoaded', function() {
    const user = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (user) {
        window.location.href = 'menu.html';
    }
});

// Función de login
function login() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember-me').checked;

    // Validaciones
    if (!username || !password) {
        showAlert('Por favor ingrese usuario y contraseña', 'error');
        return;
    }

    // Buscar usuario
    const usuario = USUARIOS.find(u => u.username === username && u.password === password);

    if (usuario) {
        // Guardar datos del usuario
        const userData = {
            username: usuario.username,
            nombre: usuario.nombre,
            role: usuario.role,
            loginTime: new Date().toISOString()
        };

        // Guardar en localStorage o sessionStorage
        if (remember) {
            localStorage.setItem('currentUser', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('currentUser', JSON.stringify(userData));
        }

        // Mostrar mensaje de éxito
        showAlert('¡Bienvenido! Ingresando al sistema...', 'success');

        // Redirigir después de 1 segundo
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 1000);
    } else {
        showAlert('Usuario o contraseña incorrectos', 'error');
    }
}

// Login demo
function loginDemo() {
    document.getElementById('username').value = 'admin';
    document.getElementById('password').value = 'admin123';
    login();
}

// Mostrar alerta con toast moderno
function showAlert(message, type) {
    // Crear contenedor de alertas si no existe
    let alertContainer = document.getElementById('alert-container');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.id = 'alert-container';
        alertContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 12px;
            max-width: 400px;
        `;
        document.body.appendChild(alertContainer);
    }

    // Crear elemento de alerta
    const alertDiv = document.createElement('div');
    const bgColor = type === 'success' ? '#d4edda' : '#f8d7da';
    const textColor = type === 'success' ? '#155724' : '#721c24';
    const borderColor = type === 'success' ? '#c3e6cb' : '#f5c6cb';
    const iconClass = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';

    alertDiv.style.cssText = `
        background-color: ${bgColor};
        color: ${textColor};
        padding: 14px 16px;
        border-radius: 12px;
        border-left: 4px solid ${borderColor};
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 14px;
        font-weight: 500;
        animation: slideIn 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    `;

    alertDiv.innerHTML = `
        <i class="fas ${iconClass}" style="flex-shrink: 0; font-size: 16px;"></i>
        <span>${message}</span>
    `;

    alertContainer.appendChild(alertDiv);

    // Auto eliminar después de 4 segundos
    setTimeout(() => {
        alertDiv.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            alertDiv.remove();
        }, 300);
    }, 4000);
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);

// Permitir login con Enter
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        login();
    }
});