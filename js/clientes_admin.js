const clientes = [
    { nombre: "Juan Pérez", email: "juan@gmail.com", telefono: "0991234567", pedidos: 12 },
    { nombre: "Ana Godoy", email: "ana@hotmail.com", telefono: "0987654321", pedidos: 5 },
    { nombre: "Carlos Ramírez", email: "carlos@gmail.com", telefono: "0912345678", pedidos: 8 },
    { nombre: "Laura Méndez", email: "laura@gmail.com", telefono: "0999988776", pedidos: 3 }
];

function cargarClientes() {
    const tbody = document.getElementById("tablaClientes");
    tbody.innerHTML = "";

    clientes.forEach((c, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${c.nombre}</td>
                <td>${c.email}</td>
                <td>${c.telefono}</td>
                <td>${c.pedidos}</td>
            </tr>
        `;
    });
}

document.addEventListener("DOMContentLoaded", cargarClientes);


document.addEventListener("DOMContentLoaded", () => {

    // Cargar el nombre del admin
    const admin = localStorage.getItem("nombreAdmin");

    if (admin) {
        // Header que muestra "Bienvenido, ..."
        if (document.getElementById("adminNombre")) {
            document.getElementById("adminNombre").innerText = "Bienvenido, " + admin;
        }

        // Sidebar — texto del admin
        if (document.getElementById("nombreSidebar")) {
            document.getElementById("nombreSidebar").innerText = admin;
        }
    }

});

