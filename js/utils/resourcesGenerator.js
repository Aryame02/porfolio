import { resources } from "../data/resources.js";

const resourcesNav = document.querySelector("#resources-nav");
const resourcesSection = document.querySelector("#resources-section");

const resourcesGenerator = () => {
    if (resourcesNav && resourcesSection) {
        resourcesNav.innerHTML = "";
        resources.forEach(({category, items}, index) => { 
            const btnCategory = `<button class="categories-button ${index === 0 ? "active" : ""}" aria-pressed="${index === 0 ? 'true' : 'false'}" data-id="${index}">${category}</button>`;
            resourcesNav.innerHTML += btnCategory;

            const resourcesContainer = document.createElement("div");
            resourcesContainer.className = `resources-container ${index === 0 ? "active" : ""}`;
            resourcesContainer.dataset.id = index;
            //Sin alt en las imágenes porque son decorativas, ya va el nombre
            const itemList = items.map(({title, url, icon, note}) => {
                return `
                    <a href="${url}" class="resource-card" target="_blank" rel="noopener noreferrer">
                        <img src="${icon}" alt="">
                        <div class="resource-card-text">
                            <h2><strong>${title}</strong></h2>
                            <p>${note}</p>
                        </div>
                    </a>
                `;

            }).join("");
            resourcesContainer.innerHTML = itemList;
            resourcesSection.appendChild(resourcesContainer);
         });

         resourcesNav.addEventListener("click", (event) => {
            if (event.target.classList.contains("categories-button"))
            {
                const id = parseInt(event.target.dataset.id);

                const navButtons = document.querySelectorAll(".categories-button");
                navButtons.forEach((button) => {
                    if (parseInt(button.dataset.id) === id) {
                        button.classList.add("active");
                        button.setAttribute("aria-pressed", "true");
                    } else {
                        button.classList.remove("active");
                        button.setAttribute("aria-pressed", "false");
                    }
                });

                const resourceContainers = document.querySelectorAll(".resources-container");
                resourceContainers.forEach((container) => {
                    if (parseInt(container.dataset.id) === id) {
                        container.classList.add("active");
                    } else {
                        container.classList.remove("active");
                    }
                });
            }
         });
        
    }
};

export { resourcesGenerator };