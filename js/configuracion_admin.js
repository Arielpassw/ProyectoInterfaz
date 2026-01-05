
document.addEventListener("DOMContentLoaded", () => {

    const nombreGuardado = localStorage.getItem("nombreAdmin");

    if (nombreGuardado) {
        document.getElementById("nombreAdmin").value = nombreGuardado;
    }

    document.getElementById("btnGuardarConfig").addEventListener("click", () => {

        const nuevoNombre = document.getElementById("nombreAdmin").value.trim();

        if (nuevoNombre === "") {
            alert("Escribe un nombre válido.");
            return;
        }

        localStorage.setItem("nombreAdmin", nuevoNombre);

        alert("Nombre actualizado.");

    });

});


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


