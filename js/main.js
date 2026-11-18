import { header, footer } from './templates/template.js';

const mainHeader = document.querySelector("#main-header");
const mainFooter = document.querySelector("#main-footer");

if (mainHeader) {
    mainHeader.innerHTML = header;
}

if (mainFooter) {
    mainFooter.innerHTML = footer;
}

