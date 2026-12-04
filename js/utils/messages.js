const ariaLabel = {
    INFO: "Información",
    SUCCESS: "Éxito",
    ERROR: "Error",
    WARNING: "Advertencia"
}

const successIcon = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Éxito">
        <circle cx="12" cy="12" r="12" fill="#22C55E"/>
        <path d="M7.5 12.5L10.5 15.5L16.5 8.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
`;

const errorIcon = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Error">
        <circle cx="12" cy="12" r="12" fill="#EF4444"/>
        <path d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
`;

const warningIcon = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Advertencia">
        <path d="M10.29 3.86L1.82 18C1.64536 18.3024 1.55296 18.6453 1.55199 18.9945C1.55101 19.3437 1.6415 19.6871 1.81442 19.9905C1.98735 20.2939 2.23672 20.5467 2.53771 20.7239C2.83869 20.901 3.18082 20.9962 3.53 21H20.47C20.8192 20.9962 21.1613 20.901 21.4623 20.7239C21.7633 20.5467 22.0127 20.2939 22.1856 19.9905C22.3585 19.6871 22.449 19.3437 22.448 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5317 3.56611 13.2807 3.32312 12.9812 3.15448C12.6817 2.98585 12.3437 2.89725 12 2.89725C11.6563 2.89725 11.3183 2.98585 11.0188 3.15448C10.7193 3.32312 10.4683 3.56611 10.29 3.86Z" fill="#FACC15"/>
        <path d="M12 9V13.5" stroke="#18181B" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="12" cy="17" r="1.25" fill="#18181B"/>
    </svg>
`;

const infoIcon = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Información">
        <circle cx="12" cy="12" r="12" fill="#38BDF8"/>
        <path d="M12 11.5V16.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="12" cy="8" r="1.25" fill="#FFFFFF"/>
    </svg>
`;

const messagesEventListener = () => {
    document.addEventListener("click", (event) => {
        const buttonAccept = event.target.closest(".buttonAccept");
        if (!buttonAccept) {
            return;
        }

        const dialog = buttonAccept.closest("dialog");
        if (!dialog) {
            return;
        }
        
        if (dialog instanceof HTMLDialogElement) {
            dialog.close();
        }
    })
}

const showMessage = (message, type = "INFO") => {
    document.body.classList.add("no-scroll");

    let icon = infoIcon;
    switch(type.toUpperCase()) {
        case "INFO":
            icon = infoIcon;
            break;
        case "SUCCESS":
            icon = successIcon;
            break;
        case "ERROR":
            icon = errorIcon;
            break;
        case "WARNING":
            icon = warningIcon;
            break;
    }
    
    //Creamos el mensaje con createElement porque podría llegar HTML en alguna respuesta de una API
    const messageDiv = document.createElement("div");
    messageDiv.className = "message";

    const messageLogo = document.createElement("p");
    messageLogo.className = "message-logo";
    messageLogo.innerHTML = icon;

    const messageText = document.createElement("p");
    messageText.textContent = message;
    messageText.id = "message-text"

    const acceptButton = document.createElement("button");
    acceptButton.className = "buttonAccept";
    acceptButton.textContent = "Aceptar";
    acceptButton.type = "button";

    messageDiv.appendChild(messageLogo);
    messageDiv.appendChild(messageText);
    messageDiv.appendChild(acceptButton);

    //Por temas de accesibilidad se usará un dialog
    const dialog = document.createElement("dialog");
    dialog.id = "message-container";
    dialog.className = "message-container";
    dialog.setAttribute("aria-label", ariaLabel[type.toUpperCase()] ?? "Información");
    dialog.setAttribute("aria-describedby", "message-text");
    dialog.appendChild(messageDiv);

    //Hay varias maneras de cerrar un dialog, lo principal se gestionará en el close
    dialog.addEventListener("close", () => {
        document.body.classList.remove("no-scroll");
        dialog.remove();
    }, { once: true });

    const header = document.querySelector("#main-header");
    header.appendChild(dialog);

    if (!dialog.open) {
        dialog.showModal();
    }
    acceptButton.focus();
}

export { showMessage, messagesEventListener }