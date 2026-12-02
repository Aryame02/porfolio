import { cheatSheetsData } from "../data/cheatsheets.js";

const cheatsheetCards = () => {
    const cheatsheetsList = document.querySelector("#cheatsheetlist");
    if (cheatsheetsList) {
        //El alt no es necesario, ya lleva título
        const cheatSheetCardList = cheatSheetsData.map(({name, icon, link})=>{
            return `
                <a class="cheatSheetCard" href="${link}">
                    <img src="${icon}" alt="">
                    <h3><strong>${name}</strong></h3>
                    <p>Guía rápida de referencia</p>
                </a>
            `;
            
        }).join("");
        cheatsheetsList.innerHTML = cheatSheetCardList;
    }
};

const cheatsheetMenuClick = () => {
    const cheatSheetMenu = document.querySelector("#cheatsheets-menu");
    if (cheatSheetMenu) {
        cheatSheetMenu.addEventListener("click", (event) => {
            event.stopPropagation();
            const links = cheatSheetMenu.querySelectorAll("a");
            links.forEach((link) => {
                if (link.dataset.id === event.target.dataset.id) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        });
    }
}

export { cheatsheetCards, cheatsheetMenuClick };