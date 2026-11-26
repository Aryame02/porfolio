import { cheatSheetsData } from "../data/cheatsheets.js";

const cheatsheetCards = () => {
    const cheatsheetsList = document.querySelector("#cheatsheetlist");
    if (cheatsheetsList) {
        const cheatSheetCardList = cheatSheetsData.map(({name, icon, link})=>{
            return `
                <a class="cheatSheetCard" href="${link}">
                    <img src="${icon}" alt="${name}">
                    <h3><strong>${name}</strong></h3>
                    <p>Guía rápida de referencia</p>
                </a>
            `;
            
        }).join("");
        cheatsheetsList.innerHTML = cheatSheetCardList;
    }
};

export { cheatsheetCards };