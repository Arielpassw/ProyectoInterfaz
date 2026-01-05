const resenas = [
    { cliente: "Juan Pérez", calificacion: 5, comentario: "Excelente comida y atención." },
    { cliente: "Ana Godoy", calificacion: 4, comentario: "Muy bueno, pero tardó un poco." },
    { cliente: "Carlos Ramírez", calificacion: 3, comentario: "El sabor bien, pero porciones pequeñas." },
    { cliente: "Laura Méndez", calificacion: 5, comentario: "Todo perfecto, volveré pronto." }
];

function cargarResenas() {
    const tbody = document.getElementById("tablaResenas");
    tbody.innerHTML = "";

    resenas.forEach((r, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${r.cliente}</td>
                <td>${"⭐".repeat(r.calificacion)}</td>
                <td>${r.comentario}</td>
            </tr>
        `;
    });
}

document.addEventListener("DOMContentLoaded", cargarResenas);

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
