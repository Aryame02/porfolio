import { header, footer } from './templates/template.js';
import { darkMode } from './utils/darkMode.js';
import { menu } from './utils/menu.js';
import { getSkills } from './utils/skillsList.js';
import { cheatsheetCards, cheatsheetMenuClick } from './utils/cheatsheetsList.js';
import { resourcesGenerator } from './utils/resourcesGenerator.js';
import { getWeather } from './utils/weather.js';
import { messagesEventListener } from './utils/messages.js';
import { contact } from './utils/contact.js';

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

//Cargar cheatsheet cards
cheatsheetCards();

//Cargamos los eventListener del menú de cheatsheet
cheatsheetMenuClick();

//Cargamos los recursos
const resourcesNav = document.querySelector("#resources-nav");
if (resourcesNav) {
    resourcesGenerator();
}

//Cargamos el event listener de los mensajes
messagesEventListener();

//Cargamos el widget del tiempo
getWeather();

//Cargamos el event listener del contacto
contact();