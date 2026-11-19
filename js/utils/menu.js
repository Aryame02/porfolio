const menu = () => {
    const menuHamburguesa = document.querySelector("#menu-hamburguesa");
    const menuNav = document.querySelector("#header-nav");

    menuHamburguesa.addEventListener("click", ()=>{
        menuNav.classList.toggle("active");
    });
}

export { menu };