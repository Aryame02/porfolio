const darkMode = () => {
    //Desactivamos las transiciones para evitar parpadeos al cargar
    document.body.classList.add("no-transition");
    
    const logoImg = document.querySelector("#logo");
    const logo = "https://res.cloudinary.com/gzec1bvi/image/upload/v1796253022/Logo_Portfolio.png";
    const logo_dark = "https://res.cloudinary.com/gzec1bvi/image/upload/v1796253060/Logo_Portfolio_Dark.jpg";

    const darkModeButton = document.querySelector("#boton-modo");
    const sunButton = document.querySelector("#icono-sol");
    const moonButton = document.querySelector("#icono-luna");

    //Función que gestiona el icono y la clase en el body
    const isDarkMode = (enabled) => {
        if (enabled) {            
            document.body.classList.add("dark-mode");
            sunButton.classList.add("invisible");
            moonButton.classList.remove("invisible");
            if (logoImg) {
                logoImg.src = logo_dark;
            }
        } else {
            document.body.classList.remove("dark-mode");
            sunButton.classList.remove("invisible");
            moonButton.classList.add("invisible");
            if (logoImg) {
                logoImg.src = logo;
            }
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
        localStorage.setItem('isDark', isDark);
        isDarkMode(isDark);
    });
}

export { darkMode };