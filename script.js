const formulario = document.getElementById("loginForm");
const emailInput = document.getElementById("Email");
const passwordInput = document.getElementById("Password");
const mensaje = document.getElementById("mensaje");
const botonLogin = formulario.querySelector("button");
const dominiosPermitidos = /@(gmail\.com|outlook\.es)$/i;

function mostrarMensaje(texto, esError = false) {
    mensaje.textContent = texto;
    mensaje.classList.toggle("login-form__message--error", esError);
}

emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("login-form__input--error")) {
        emailInput.classList.remove("login-form__input--error");
        emailInput.removeAttribute("aria-invalid");
        emailInput.removeAttribute("aria-describedby");
        mostrarMensaje("");
    }
});

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;

    if (!dominiosPermitidos.test(email)) {
        emailInput.classList.add("login-form__input--error");
        emailInput.setAttribute("aria-invalid", "true");
        emailInput.setAttribute("aria-describedby", "mensaje");
        mostrarMensaje("Usa un correo de Gmail o de Outlook.es.", true);
        emailInput.focus();
        return;
    }

    const datos = {
        email: email,
        password: password
    };

    botonLogin.disabled = true;

    try {
        mostrarMensaje("Conectando...");

        // Enviar los datos al servidor
        const respuesta = await fetch(
            "http://192.168.40.8:3000/api/auth",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos),
                signal: AbortSignal.timeout(10000)
            }
        );

        // Comprobar la respuesta HTTP
        if (respuesta.status === 401) {
            mostrarMensaje("Correo o contraseña incorrectos.", true);
            return;
        }

        if (respuesta.status === 400) {
            mostrarMensaje("Revisa el correo y la contraseña.", true);
            return;
        }

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        mostrarMensaje("Solicitud recibida por el servidor");

    } catch (error) {
        console.error("Error de conexión:", error);
        mostrarMensaje("El servidor no está disponible. Intenta más tarde.", true);
    } finally {
        botonLogin.disabled = false;
    }
});
