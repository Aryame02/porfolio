import { showMessage } from "./messages.js";

const contact = () => {
    const form = document.querySelector("#contact-form");
    if (!form) {
        return;
    }

    //Event listener para que no se haga automático el envío a formsubmit para gestionar los mensajes de cara al usuario
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formButtons = document.querySelector("#formulario-botones");
        const enviandoMensaje = document.querySelector("#enviando-mensaje");
        formButtons.classList.add("invisible");
        formButtons.disabled = true;
        enviandoMensaje.classList.remove("invisible");

        const formData = new FormData(form);
        const info = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("https://formsubmit.co/ajax/3ac584b90c6c6d8a5884faa077e702ee", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(info)
            });
            if (!response.ok) {
                throw new Error("Error al enviar el correo");
            }
            const data = await response.json();
            if (data.success !== "true") {
                throw new Error("Hubo un problema al enviar el correo");
            }
            const message = document.querySelector("#message-container");
            message.innerHTML = showMessage("Correo enviado con éxito", false);
            message.classList.remove("invisible");
            form.reset();
        } catch (error) {
            const errorMessage = error.message ? error.message : "Ha habido un error, inténtelo de nuevo";
            const message = document.querySelector("#message-container");
            message.innerHTML = showMessage(errorMessage, true);
            message.classList.remove("invisible");
        } finally {
            formButtons.classList.remove("invisible");
            formButtons.disabled = false;
            enviandoMensaje.classList.add("invisible");
        }
    });
}

export { contact };