const messagesEventListener = () => {
    document.addEventListener("click", (event) => {
        const buttonAccept = event.target.closest(".buttonAccept");
        const messageContainer = event.target.closest("#message-container");
        if (!buttonAccept || !messageContainer) {
            return;
        }

        messageContainer.classList.add("invisible");
        document.body.classList.remove("no-scroll");
    })
}

const showMessage = (message, isError) => {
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

    document.body.classList.add("no-scroll");

    const messageContainer = `
        <div class="message">
            <p class="message-logo">${isError ? errorIcon : successIcon}</p>
            <p>${message}</p>
            <button class="buttonAccept" id="buttonAccept">Aceptar</button>
        </div>
    `;

    return messageContainer;
}

export { showMessage, messagesEventListener }