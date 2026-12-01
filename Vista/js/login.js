
const API_URL = "http://127.0.0.1:3000/api";
// === LOGIN CON GOOGLE ===
function handleGoogleLogin(response) {
    console.log("Credential recibido:", response.credential);

    const credential = response.credential;
    const mensaje = document.getElementById('mensaje-login');
    mensaje.textContent = 'Verificando con Google...';
    mensaje.className = 'text-center mb-3 text-muted';

    // 👇 URL ABSOLUTA al backend (puerto 3000)
    fetch('http://127.0.0.1:3000/api/auth/google', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ credential })
    })
    .then(async (res) => {
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`Error ${res.status}: ${errorText}`);
        }
        return res.json();
    })
    .then((data) => {
        if (!data.token) {
            mensaje.textContent = data.mensaje || 'Error al iniciar sesión';
            mensaje.className = 'text-center mb-3 text-danger';
            return;
        }

        localStorage.setItem('token', data.token);
        localStorage.setItem('usuario', JSON.stringify(data.usuario));

        mensaje.textContent = '¡Bienvenido!';
        mensaje.className = 'text-center mb-3 text-success';

        window.location.href = 'index.html';
    })
    .catch((err) => {
        console.error('Error en login Google:', err.message);
        mensaje.textContent = 'Error: Revisa la consola para más detalles';
        mensaje.className = 'text-center mb-3 text-danger';
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("form-login");
    const mensaje = document.getElementById("mensaje-login");
    const botonVisitante = document.getElementById("continuar-visitante");
    const botonSalir = document.getElementById("cerrar-sesion");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        mensaje.textContent = "";
        mensaje.className = "text-center mb-3";

        const correo = document.getElementById("correo").value.trim();
        const contrasena = document.getElementById("contrasena").value;

        try {
            const respuesta = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    correo,
                    contrasena
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "No se pudo iniciar sesión");
            }

            localStorage.setItem("token", datos.token);
            localStorage.setItem("usuario", JSON.stringify(datos.usuario));

            window.location.href = datos.usuario.rol === "admin"
                ? "admin.html"
                : "perfil.html";

        } catch (error) {
            mensaje.textContent = error.message;
            mensaje.classList.add("text-danger");
        }
    });

    botonVisitante.addEventListener("click", () => {
        window.location.href = "index.html";
    });

    botonSalir.addEventListener("click", (event) => {
        event.preventDefault();
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        window.location.href = "index.html";
    });
});
