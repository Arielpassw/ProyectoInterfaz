document.addEventListener("DOMContentLoaded", function () {

    const formLogin = document.getElementById("formLogin");

    formLogin.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const pass = document.getElementById("loginPass").value.trim();

        // SOLO VALIDAR SI ES CORREO DE ADMIN
        if (email === "admin@papus.com") {

            if (pass === "12345") {
                const adminUser = {
                    nombre: "Administrador Papu's",
                    rol: "admin"
                };

                localStorage.setItem("loggedAdmin", JSON.stringify(adminUser));
                window.location.href = "dashboard_admin.html";
                return;
            }

            alert("Contraseña incorrecta.");
            return;
        }

        // SI NO ES CORREO DE ADMIN, NO VALIDAR NADA EN ESTE SCRIPT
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

// Cerrar sesión admin
document.addEventListener("DOMContentLoaded", () => {

    const btnCerrarSesion = document.getElementById("btnCerrarSesion");

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {

            // Si quieres limpiar datos de sesión del usuario:
            localStorage.removeItem("usuarioActual");
            sessionStorage.clear();

            // Redirigir al login
            window.location.href = "login.html";
        });
    }

});


