const menu = () => {
    const menuHamburguesa = document.querySelector("#menu-hamburguesa");
    const menuNav = document.querySelector("#header-nav");
    const links = menuNav.querySelectorAll("ul li");

    menuHamburguesa.addEventListener("click", (event)=>{
        event.stopPropagation();
        menuNav.classList.toggle("active");
    });

    //Cerrar el menú cuando se haga click en un enlace del menú
    links.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.stopPropagation();
            menuNav.classList.remove("active");
        });
    });

    //Cerrar el menú si hacemos click fuera del menú
    document.addEventListener("click", (event) => {
        menuNav.classList.remove("active");
    });
}

export { menu };