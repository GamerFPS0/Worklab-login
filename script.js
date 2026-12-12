
//http://192.168.40.8:3000
const formulario = document.getElementById("loginForm");
const emailInput = document.getElementById("Email");
const passwordInput = document.getElementById("Password");
const mensaje = document.getElementById("mensaje");
const dominioPermitidos = /@(gmail\.com|outlook\.es)$/i;

console.log(formulario);

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;

    if (!dominioPermitidos.test(email)) {
        mensaje.textContent = "Usa un correo de Gmail o de Outlook.es.";
        return;
    }

    const datos = {
        email: email,
        password: password
    };

    try {
        mensaje.textContent = "Conectando...";

        // 3. Enviar los datos al servidor
        const respuesta = await fetch(
            "http://192.168.40.8:3000/api/auth",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            }
        );

        // 4. Comprobar la respuesta HTTP
        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        console.log("Estado:", respuesta.status);
        mensaje.textContent = "Solicitud recibida por el servidor";

    } catch (error) {
        console.error("Error de conexión:", error);
        mensaje.textContent = "No se pudo completar la solicitud";
    }
});

//hacer la primera capa de validacion de frontend, para que no se envie el formulario si los campos estan vacios
// y hacer UI y UX para que el usuario sepa que debe llenar los campos, y si los llena mal, que se le indique que lo haga correctamente, UI meteler colores mas cosas, UX 
// se requiere el desing sistem y con el responsive desing y las media quierys 
// meter conceptos de UX debo darle al usuario una retroalimentación visual y textual de lo que está haciendo mal, por ejemplo, si el email no es válido, mostrar un mensaje debajo del campo de email indicando que debe ingresar un email válido.
//

