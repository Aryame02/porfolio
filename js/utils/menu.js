const menu = () => {
    const menuHamburguesa = document.querySelector("#menu-hamburguesa");
    const menuNav = document.querySelector("#header-nav");
    const links = menuNav.querySelector("ul");

    menuHamburguesa.addEventListener("click", (event)=>{
        event.stopPropagation();
        menuHamburguesa.setAttribute("aria-expanded", menuHamburguesa.getAttribute("aria-expanded") === "true" ? "false" : "true");
        menuNav.classList.toggle("active");
    });

    //Cerrar el menú cuando se haga click en un enlace del menú
    links.addEventListener("click", (event) => {
        event.stopPropagation();
        menuHamburguesa.setAttribute("aria-expanded", "false");
        menuNav.classList.remove("active");
    });

    //Cerrar el menú si hacemos click fuera del menú
    document.addEventListener("click", () => {
        menuHamburguesa.setAttribute("aria-expanded", "false");
        menuNav.classList.remove("active");
    });
}

export { menu };