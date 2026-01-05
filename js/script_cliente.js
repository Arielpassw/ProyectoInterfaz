document.addEventListener("DOMContentLoaded", () => {

    /* 1. REGISTRO DE USUARIO */
    const formRegistro = document.getElementById("formRegistro");

    if (formRegistro) {
        formRegistro.addEventListener("submit", function (e) {
            e.preventDefault(); // evita el error 405

            const nombre = document.getElementById("fullname").value;
            const email = document.getElementById("email").value;
            const pass = document.getElementById("password").value;
            const pass2 = document.getElementById("confirm").value;

            if (pass !== pass2) {v
                alert("Las contraseñas no coinciden.");
                return;
            }

            // OBJETO (como un diccionario)
            const usuarioNuevo = {
                nombre: nombre,
                email: email,
                password: pass
            };

            // Guardar usuario en localStorage
            localStorage.setItem("registeredUser", JSON.stringify(usuarioNuevo));

            alert("Cuenta creada correctamente ✔");
            window.location.href = "login.html";
        });
    }


    /*2. LOGIN DE USUARIO*/
    const formLogin = document.getElementById("formLogin");

    if (formLogin) {
        formLogin.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("loginEmail").value;
            const pass = document.getElementById("loginPass").value;

            // IGNORAR SI ES CORREO DEL ADMIN
            if (email === "admin@papus.com") {
                return; // aquí se encargará script_admin.js
            }

            const datosGuardados = JSON.parse(localStorage.getItem("registeredUser"));

            if (!datosGuardados) {
                alert("No existe ningún usuario registrado.");
                return;
            }

            if (email === datosGuardados.email && pass === datosGuardados.password) {

                localStorage.setItem("loggedUser", JSON.stringify(datosGuardados));

                alert("Bienvenido " + datosGuardados.nombre);
                window.location.href = "dashboard_cliente.html";
            }
            else {
                alert("Correo o contraseña incorrectos.");
            }
        });
    }


    /*3. MOSTRAR USUARIO EN EL DASHBOARD */
    const usuarioActual = JSON.parse(localStorage.getItem("loggedUser"));

    const usernameDisplay = document.getElementById("usernameDisplay");
    if (usernameDisplay && usuarioActual) {
        usernameDisplay.textContent = usuarioActual.nombre;
    }


    /* 4. PROTEGER EL DASHBOARD */
    if (window.location.pathname.includes("dashboard_cliente.html")) {
        if (!usuarioActual) {
            alert("Debes iniciar sesión primero.");
            window.location.href = "login.html";
        }
    }


    /*5. CERRAR SESIÓN*/
    const btnCerrarSesion = document.getElementById("btnCerrarSesion");

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            localStorage.removeItem("loggedUser");
            alert("Sesión cerrada correctamente.");
            window.location.href = "login.html";
        });
    }


    /* 6. RECUPERAR CONTRASEÑA*/
    const formRecover = document.getElementById("formRecover");

    if (formRecover) {
        formRecover.addEventListener("submit", function (e) {
            e.preventDefault();

            const correoIngresado = document.getElementById("recoverEmail").value;

            const user = JSON.parse(localStorage.getItem("registeredUser"));

            if (!user) {
                alert("No hay ninguna cuenta registrada.");
                return;
            }

            if (correoIngresado !== user.email) {
                alert("Ese correo no pertenece a ninguna cuenta.");
                return;
            }

            // Simulación académica
            localStorage.setItem("resetRequest", JSON.stringify({
                email: correoIngresado,
                fecha: new Date().toISOString()
            }));

            alert("Enlace de recuperación enviado (simulado).");
            window.location.href = "login.html";
        });
    }

});


//  DASHBOARD CLIENTE 

document.addEventListener("DOMContentLoaded", () => {
    // ===== 1. Navegación entre secciones =====
    const botonesNav = document.querySelectorAll(".nav-link");
    const secciones = document.querySelectorAll(".seccion");
    const tituloSeccion = document.getElementById("tituloSeccion");

    botonesNav.forEach((btn) => {
        btn.addEventListener("click", () => {
            const objetivo = btn.dataset.section;
            const titulo = btn.dataset.title || btn.querySelector("span").textContent;

            // Quitar "active" de todos
            botonesNav.forEach((b) => b.classList.remove("active"));
            // Activar el botón actual
            btn.classList.add("active");

            // Ocultar todas las secciones
            secciones.forEach((sec) => sec.classList.remove("activa"));
            // Mostrar la seleccionada
            const seccionActiva = document.getElementById(objetivo);
            if (seccionActiva) {
                seccionActiva.classList.add("activa");
            }

            // Actualizar título de la barra superior
            tituloSeccion.textContent = titulo;
        });
    });

    // 2. Manejo básico de usuario (localStorage)
    const nombreHeader = document.getElementById("nombreUsuarioHeader");
    const nombreInicio = document.getElementById("nombreUsuarioInicio");
    const perfilNombre = document.getElementById("perfilNombre");
    const perfilCorreo = document.getElementById("perfilCorreo");

    // Recuperar usuario guardado o crear uno de ejemplo
    let savedUser = localStorage.getItem("loggedUser");
    let user;

    if (savedUser) {
        user = JSON.parse(savedUser);
    } else {
        user = {
            nombre: "Cliente Papu",
            correo: "cliente@papus.com"
        };
        localStorage.setItem("loggedUser", JSON.stringify(user));
    }

    // Mostrar usuario en distintas partes
    if (nombreHeader) nombreHeader.textContent = user.nombre;
    if (nombreInicio) nombreInicio.textContent = user.nombre;
    if (perfilNombre) perfilNombre.textContent = user.nombre;
    if (perfilCorreo) perfilCorreo.textContent = user.correo;

    // ===== 3. Datos de ejemplo para pedidos =====
    const pedidosEjemplo = [
        {
            fecha: "2024-10-20",
            detalle: "Parrillada familiar + 2 bebidas",
            estado: "Entregado",
            total: 32.5
        },
        {
            fecha: "2024-11-02",
            detalle: "Hamburguesa Papu's + papas",
            estado: "Entregado",
            total: 11.0
        },
        {
            fecha: "2024-11-15",
            detalle: "Lomo fino grill + bebida",
            estado: "En proceso",
            total: 18.75
        }
    ];

    const tbodyPedidos = document.getElementById("tbodyPedidos");
    const statTotalPedidos = document.getElementById("statTotalPedidos");

    function cargarPedidos() {
        if (!tbodyPedidos) return;

        tbodyPedidos.innerHTML = "";
        pedidosEjemplo.forEach((p, index) => {
            const tr = document.createElement("tr");

            const tdNum = document.createElement("td");
            tdNum.textContent = index + 1;

            const tdFecha = document.createElement("td");
            tdFecha.textContent = p.fecha;

            const tdDetalle = document.createElement("td");
            tdDetalle.textContent = p.detalle;

            const tdEstado = document.createElement("td");
            const spanEstado = document.createElement("span");
            spanEstado.textContent = p.estado;
            spanEstado.classList.add("badge-estado");
            if (p.estado === "Entregado") {
                spanEstado.classList.add("badge-entregado");
            } else {
                spanEstado.classList.add("badge-en-proceso");
            }
            tdEstado.appendChild(spanEstado);

            const tdTotal = document.createElement("td");
            tdTotal.textContent = `$ ${p.total.toFixed(2)}`;

            tr.appendChild(tdNum);
            tr.appendChild(tdFecha);
            tr.appendChild(tdDetalle);
            tr.appendChild(tdEstado);
            tr.appendChild(tdTotal);

            tbodyPedidos.appendChild(tr);
        });

        if (statTotalPedidos) {
            statTotalPedidos.textContent = pedidosEjemplo.length.toString();
        }
    }

    cargarPedidos();

    //  4. Manejo de reservas (localStorage) 
    const formReserva = document.getElementById("formReserva");
    const mensajeReserva = document.getElementById("mensajeReserva");
    const listaReservas = document.getElementById("listaReservas");
    const statReservasActivas = document.getElementById("statReservasActivas");

    let reservas = JSON.parse(localStorage.getItem("reservasPapu")) || [];

    function actualizarContadorReservas() {
        if (statReservasActivas) {
            statReservasActivas.textContent = reservas.length.toString();
        }
    }

    function pintarReservas() {
        if (!listaReservas) return;

        listaReservas.innerHTML = "";

        if (reservas.length === 0) {
            const msg = document.createElement("p");
            msg.textContent = "Aún no tienes reservas registradas.";
            msg.style.fontSize = "0.9rem";
            msg.style.color = "#7a6b5a";
            listaReservas.appendChild(msg);
            return;
        }

        reservas.forEach((r, index) => {
            const card = document.createElement("div");
            card.classList.add("card-reserva");

            const header = document.createElement("div");
            header.classList.add("card-reserva-header");

            const titulo = document.createElement("span");
            titulo.textContent = `Reserva #${index + 1}`;

            const fechaHora = document.createElement("span");
            fechaHora.textContent = `${r.fecha} • ${r.hora}`;

            header.appendChild(titulo);
            header.appendChild(fechaHora);

            const detalle = document.createElement("div");
            detalle.classList.add("card-reserva-detalle");
            detalle.innerHTML = `
                <p><strong>Nombre:</strong> ${r.nombre}</p>
                <p><strong>Personas:</strong> ${r.personas} • <strong>Sucursal:</strong> ${r.sucursal}</p>
                ${r.comentarios ? `<p><strong>Comentario:</strong> ${r.comentarios}</p>` : ""}
            `;

            card.appendChild(header);
            card.appendChild(detalle);

            listaReservas.appendChild(card);
        });
    }

    // Pintar reservas al cargar
    pintarReservas();
    actualizarContadorReservas();

    // Enviar formulario de reserva
    if (formReserva) {
        formReserva.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombre = document.getElementById("nombreReserva").value.trim();
            const fecha = document.getElementById("fechaReserva").value;
            const hora = document.getElementById("horaReserva").value;
            const personas = parseInt(document.getElementById("personasReserva").value, 10);
            const sucursal = document.getElementById("sucursalReserva").value;
            const comentarios = document.getElementById("comentariosReserva").value.trim();

            if (!nombre || !fecha || !hora || !sucursal || !personas || personas <= 0) {
                if (mensajeReserva) {
                    mensajeReserva.textContent = "Por favor completa todos los campos obligatorios.";
                    mensajeReserva.style.color = "#b3261e";
                }
                return;
            }

            const nuevaReserva = {
                nombre,
                fecha,
                hora,
                personas,
                sucursal,
                comentarios
            };

            reservas.push(nuevaReserva);
            localStorage.setItem("reservasPapu", JSON.stringify(reservas));

            pintarReservas();
            actualizarContadorReservas();

            if (mensajeReserva) {
                mensajeReserva.textContent = `¡Reserva registrada para el ${fecha} a las ${hora}!`;
                mensajeReserva.style.color = "#25632b";
            }

            formReserva.reset();
        });
    }

    // 5. Edición simple de perfil (también guardado en localStorage) 
    const formPerfil = document.getElementById("formPerfil");
    const inputNombrePerfil = document.getElementById("inputNombrePerfil");
    const inputCorreoPerfil = document.getElementById("inputCorreoPerfil");
    const mensajePerfil = document.getElementById("mensajePerfil");

    // Cargar valores iniciales en inputs
    if (inputNombrePerfil) inputNombrePerfil.value = user.nombre;
    if (inputCorreoPerfil) inputCorreoPerfil.value = user.correo;

    if (formPerfil) {
        formPerfil.addEventListener("submit", (e) => {
            e.preventDefault();

            const nuevoNombre = inputNombrePerfil.value.trim();
            const nuevoCorreo = inputCorreoPerfil.value.trim();

            if (!nuevoNombre || !nuevoCorreo) {
                if (mensajePerfil) {
                    mensajePerfil.textContent = "Los campos no pueden estar vacíos.";
                    mensajePerfil.style.color = "#b3261e";
                }
                return;
            }

            // Actualizar usuario
            user.nombre = nuevoNombre;
            user.correo = nuevoCorreo;
            localStorage.setItem("loggedUser", JSON.stringify(user));

            // Reflejar cambios en la vista
            if (nombreHeader) nombreHeader.textContent = user.nombre;
            if (nombreInicio) nombreInicio.textContent = user.nombre;
            if (perfilNombre) perfilNombre.textContent = user.nombre;
            if (perfilCorreo) perfilCorreo.textContent = user.correo;

            if (mensajePerfil) {
                mensajePerfil.textContent = "Datos actualizados correctamente.";
                mensajePerfil.style.color = "#25632b";
            }
        });
    }

    // 6. Botón "Cerrar sesión" 
    const btnCerrarSesion = document.getElementById("btnCerrarSesion");
    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            // Para el proyecto académico solo limpiamos los datos de ejemplo
            localStorage.removeItem("loggedUser");
            // Opcional: también reservas
            // localStorage.removeItem("reservasPapu");

            alert("Sesión cerrada (demo). En un sistema real redirigirías al login.");
            // window.location.href = "login.html"; // si ya tienes login
        });
    }
});


//  GUARDAR RESEÑAS 
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector(".formulario");

    if (!formulario) return;

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const comentario = document.getElementById("comentario").value.trim();
        const calificacion = document.querySelector('input[name="calificacion"]:checked');

        // VALIDACIONES
        if (nombre === "") {
            alert("Por favor ingresa tu nombre.");
            return;
        }

        if (!calificacion) {
            alert("Por favor selecciona una calificación.");
            return;
        }

        if (comentario.length < 5) {
            alert("El comentario debe tener al menos 5 caracteres.");
            return;
        }

        // OBJETO DE RESEÑA
        const nuevaResena = {
            nombre: nombre,
            comentario: comentario,
            calificacion: parseInt(calificacion.value),
            fecha: new Date().toISOString()
        };

        // GUARDAR EN LOCALSTORAGE
        let listaResenas = JSON.parse(localStorage.getItem("reseñasPapu")) || [];
        listaResenas.unshift(nuevaResena);
        localStorage.setItem("reseñasPapu", JSON.stringify(listaResenas));

        alert("¡Gracias por tu reseña!");

        formulario.reset();
        mostrarResenas();
    });

    // Mostrar reseñas al cargar
    mostrarResenas();
});


//  MOSTRAR RESEÑAS GUARDADAS
function mostrarResenas() {
    const contenedor = document.getElementById("resenasGuardadas");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    const lista = JSON.parse(localStorage.getItem("reseñasPapu")) || [];

    lista.forEach(resena => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <p class="nombre">${resena.nombre}</p>
            <p class="estrellas">
                ${"★".repeat(resena.calificacion)}${"☆".repeat(5 - resena.calificacion)}
            </p>
            <p class="comentario">${resena.comentario}</p>
            <hr>
        `;

        contenedor.appendChild(tarjeta);
    });
}


// Cargar datos del usuario en el perfil
document.addEventListener("DOMContentLoaded", () => {

    let user = JSON.parse(localStorage.getItem("loggedUser"));

    if (!user) {
        console.warn("No hay usuario logueado.");
        return;
    }

    // Valores existentes o vacíos
    let nombre = user.nombre || "";
    let apellido = user.apellido || "";
    let telefono = user.telefono || "";
    let correo = user.email || "";   

    // Mostrar en “Información básica del cliente”
    document.getElementById("perfilNombre").textContent = nombre;
    document.getElementById("perfilCorreo").textContent = correo;

    // Rellenar formulario
    document.getElementById("inputNombrePerfil").value = nombre;
    document.getElementById("inputApellidoPerfil").value = apellido;
    document.getElementById("inputTelefonoPerfil").value = telefono;

    // Correo NO editable
    document.getElementById("inputCorreoPerfil").value = correo;
    document.getElementById("inputCorreoPerfil").readOnly = true;
});
