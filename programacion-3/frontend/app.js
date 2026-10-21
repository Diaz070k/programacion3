let miModal;

document.addEventListener('DOMContentLoaded', () => {
    miModal = new bootstrap.Modal(document.getElementById('modalUsuario'));
});

async function autenticar() {
    const user = document.getElementById('loginUser').value;
    const pass = document.getElementById('loginPass').value;

    const res = await fetch('/auth', {
        method: 'POST',
        body: JSON.stringify({ usuario: user, clave: pass })
    });
    const data = await res.json();

    if (data.status === 'ok') {
        document.getElementById('seccionLogin').classList.add('d-none');
        document.getElementById('seccionSistema').classList.remove('d-none');
        document.getElementById('mensajeBienvenida').innerHTML = `👋 ¡Hola, <b>${user}</b>! Bienvenido al sistema de gestión.`;
        cargarTabla();
    } else {
        alert("Acceso Denegado: Credenciales incorrectas");
    }
}

function salir() {
    location.reload();
}

async function cargarTabla() {
    const filtro = document.getElementById('inputBuscar').value;
    const res = await fetch('/usuarios?buscar=' + filtro);
    const usuarios = await res.json();

    let html = "";
    usuarios.forEach(u => {
        html += `
            <tr>
                <td>${u.usuario}</td>
                <td>${u.nombre}</td>
                <td>${u.direccion || '-'}</td>
                <td>${u.telefono || '-'}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick='prepararEdicion(${JSON.stringify(u)})'>Editar</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="eliminarUsuario(${u.idUsuario})">Eliminar</button>
                </td>
            </tr>
        `;
    });
    document.getElementById('cuerpoTabla').innerHTML = html;
}

function abrirModal() {
    document.getElementById('formId').value = "";
    document.getElementById('formUser').value = "";
    document.getElementById('formPass').value = "";
    document.getElementById('formName').value = "";
    document.getElementById('formDir').value = "";
    document.getElementById('formTel').value = "";
    miModal.show();
}

function prepararEdicion(usuario) {
    document.getElementById('formId').value = usuario.idUsuario;
    document.getElementById('formUser').value = usuario.usuario;
    document.getElementById('formPass').value = usuario.clave;
    document.getElementById('formName').value = usuario.nombre;
    document.getElementById('formDir').value = usuario.direccion || "";
    document.getElementById('formTel').value = usuario.telefono || "";
    miModal.show();
}

async function guardarUsuario() {
    const id = document.getElementById('formId').value;

    const payload = {
        accion: id ? 'editar' : 'nuevo',
        idUsuario: id,
        usuario: document.getElementById('formUser').value,
        clave: document.getElementById('formPass').value,
        nombre: document.getElementById('formName').value,
        direccion: document.getElementById('formDir').value,
        telefono: document.getElementById('formTel').value
    };

    const res = await fetch('/usuarios', { method: 'POST', body: JSON.stringify(payload) });
    const data = await res.json();

    if (data.status === 'ok') {
        miModal.hide();
        cargarTabla();
    } else {
        alert("Error al guardar: " + data.status);
    }
}

async function eliminarUsuario(id) {
    if (confirm("¿Estás seguro de eliminar este usuario?")) {
        const payload = { accion: 'eliminar', idUsuario: id };
        const res = await fetch('/usuarios', { method: 'POST', body: JSON.stringify(payload) });
        const data = await res.json();
        if (data.status === 'ok') cargarTabla();
    }
}