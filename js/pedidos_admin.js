// Lista de pedidos (mock data)
const pedidos = [
    { cliente: "Juan Pérez", pedido: "Hamburguesa + papas", total: 11.00, estado: "Entregado" },
    { cliente: "Ana Godoy", pedido: "Parrillada familiar", total: 32.50, estado: "En proceso" },
    { cliente: "Carlos Ramírez", pedido: "Pasta Alfredo", total: 8.00, estado: "Pendiente" },
    { cliente: "Rosa León", pedido: "Encebollado", total: 5.00, estado: "Cancelado" }
];


// Función para asignar clase según estado
function obtenerClaseEstado(estado) {
    switch (estado.toLowerCase()) {
        case "entregado": return "estado entregado";
        case "en proceso": return "estado proceso";
        case "pendiente": return "estado pendiente";
        case "cancelado": return "estado cancelado";
        default: return "estado pendiente";
    }
}


// Llenar la tabla
function cargarPedidos() {
    const tbody = document.getElementById("tablaPedidos");
    tbody.innerHTML = "";

    pedidos.forEach((p, index) => {
        const claseEstado = obtenerClaseEstado(p.estado);

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${p.cliente}</td>
                <td>${p.pedido}</td>
                <td>$${p.total.toFixed(2)}</td>
                <td><span class="${claseEstado}">${p.estado}</span></td>
            </tr>
        `;
    });
}

// Ejecutar cuando cargue la página
document.addEventListener("DOMContentLoaded", cargarPedidos);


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

