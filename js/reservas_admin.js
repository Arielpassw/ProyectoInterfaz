const reservas = [
    { cliente: "Juan Pérez", fecha: "2025-12-01", hora: "18:30", personas: 4, estado: "Confirmada" },
    { cliente: "Laura Méndez", fecha: "2025-12-01", hora: "20:00", personas: 2, estado: "Pendiente" },
    { cliente: "Carlos Ruiz", fecha: "2025-12-02", hora: "19:15", personas: 5, estado: "Cancelada" },
];

function cargarReservas() {
    const tbody = document.getElementById("tablaReservas");
    tbody.innerHTML = "";

    reservas.forEach((r, index) => {
        let claseEstado = "";

        if (r.estado === "Confirmada") claseEstado = "estado entregado";
        else if (r.estado === "Pendiente") claseEstado = "estado proceso";
        else claseEstado = "estado pendiente";

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${r.cliente}</td>
                <td>${r.fecha}</td>
                <td>${r.hora}</td>
                <td>${r.personas}</td>
                <td><span class="${claseEstado}">${r.estado}</span></td>
            </tr>
        `;
    });
}

document.addEventListener("DOMContentLoaded", cargarReservas);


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
