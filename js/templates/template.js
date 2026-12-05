//Se pondrá un enlace "skip-menu" para poder saltar al contenido principal sin pasar por el menú para los lectores de pantalla
const header = `
    <a class="skip-menu" href="#main-content">Ir al contenido principal</a>
    <a href="index.html">
        <img
        id="logo"
        class="logo"
        src="https://res.cloudinary.com/gzec1bvi/image/upload/v1793211988/Logo_Portfolio.jpg"
        alt="Logo del portfolio: iniciales DR en fondo azul"
        />
    </a>
    <nav id="header-nav" class="header-nav" aria-label="Navegación principal">
        <ul class="header-menu">
            <li id="weather-widget"></li>
            <li><a href="about.html">About</a></li>
            <li><a href="index.html#skills">Skills</a></li>            
            <li><a href="index.html#projects">Proyectos</a></li>
            <li><a href="index.html#cheatsheets">Cheatsheets</a></li>
            <li><a href="recursos.html">Recursos</a></li>
            <li><a href="contacto.html">Contacto</a></li>
        </ul>
    </nav>

    <button id="boton-modo" class="boton-modo" aria-label="Botón para cambiar del modo claro al oscuro y viceversa">
        <img id="icono-sol" class="icono-theme" src="https://res.cloudinary.com/gzec1bvi/image/upload/v1795037912/Modo-Claro.png" alt="Icono de un sol que indica que estamos en el modo claro">
        <img id="icono-luna" class="icono-theme invisible" src="https://res.cloudinary.com/gzec1bvi/image/upload/v1795037946/Modo-Oscuro.png" alt="Icono de una luna que indica que estamos en el modo oscuro">
    </button>
    <button
        class="menu-hamburguesa"
        id="menu-hamburguesa"
        aria-label="Menú de navegación principal"
        aria-expanded="false"
        aria-controls="header-nav"
    >
        <span></span>
        <span></span>
        <span></span>
    </button>
`;

const footer = `
      <ul>
        <li><a href="https://github.com/Aryame02" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="https://www.linkedin.com/in/daniel-rojas-lopez" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="contacto.html">Contacto</a></li>
      </ul>
      <p>Hecho con <span class="corazon-latiendo">&#10084;</span> por Dani</p>
      <p>&copy;Daniel Rojas López - FullStack Developer & Ingeniero Técnico en Informática de Sistemas</p>
`;

export { header, footer };