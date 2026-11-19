const darkMode = () => {
    //Desactivamos las transiciones para evitar parpadeos al cargar
    document.body.classList.add("no-transition");
    
    const darkModeButton = document.querySelector("#boton-modo");
    const sunButton = document.querySelector("#icono-sol");
    const moonButton = document.querySelector("#icono-luna");

    //Función que gestiona el icono y la clase en el body
    const isDarkMode = (enabled) => {
        if (enabled) {            
            document.body.classList.add("dark-mode");
            sunButton.classList.add("invisible");
            moonButton.classList.remove("invisible");
        } else {
            document.body.classList.remove("dark-mode");
            sunButton.classList.remove("invisible");
            moonButton.classList.add("invisible");
        }
    }

    //Cogemos el tema del localStorage y lo gestionamos con la función anterior
    let isDark = localStorage.getItem("isDark") === "true";
    isDark ? isDarkMode(true) : isDarkMode(false);
    
    //Volvemos a activar las transiciones
    setTimeout(() => {
        document.body.classList.remove("no-transition");
    }, 0);

    //Evento para el botón del modo claro-oscuro
    darkModeButton.addEventListener("click", ()=>{
        isDark = !isDark;
        document.body.classList.toggle("dark-mode");
        localStorage.setItem('isDark', isDark);
        isDarkMode(isDark);
    });
}

export { darkMode };