import { header, footer } from './templates/template.js';
import { darkMode } from './utils/darkMode.js';
import { menu } from './utils/menu.js';
import { getSkills } from './utils/skillsList.js';

//Cargamos el header y el footer
const mainHeader = document.querySelector("#main-header");
const mainFooter = document.querySelector("#main-footer");

if (mainHeader) {
    mainHeader.innerHTML = header;
}

if (mainFooter) {
    mainFooter.innerHTML = footer;
}

//Gestionamos el tema claro-oscuro
darkMode();

//Menú hamburguesa
menu();

//Cargar skills
getSkills();