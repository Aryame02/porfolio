import { resources } from "../data/resources.js";

const resourcesNav = document.querySelector("#resources-nav");
const resourcesSection = document.querySelector("#resources-section");

const resourcesGenerator = () => {
    if (resourcesNav && resourcesSection) {
        resourcesNav.innerHTML = "";
        resources.forEach(({category, items}, index) => { 
            const btnCategory = `<button class="categories-button ${index === 0 ? "active" : ""}" data-id="${index}">${category}</button>`;
            resourcesNav.innerHTML += btnCategory;

            const resourcesContainer = document.createElement("div");
            resourcesContainer.className = `resources-container ${index === 0 ? "active" : ""}`;
            resourcesContainer.dataset.id = index;

            const itemList = items.map(({title, url, icon, note}) => {
                return `
                    <a href="${url}" class="resource-card" target="_blank">
                        <img src="${icon}" alt="${title}">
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
                    } else {
                        button.classList.remove("active");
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