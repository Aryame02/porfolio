import { projects } from '../data/projects.js';

const projectsLists = () => {
    const projectsContainer = document.querySelector("#projects-container");
    if (!projectsContainer) {
        return;
    }
    projectsContainer.innerHTML = "";
    const projs = projects.map((project) => {
        return `
            <article class="project-card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map((tag) => {
                        return `
                            <span class="tag">${tag}</span>
                        `;
                    }).join("")}
                </div>
                <div class="project-buttons">
                    <a class="main-button" href="${project.githubURL}" target="_blank" rel="noopener noreferrer" >Ver en GitHub</a>
                    ${project.demoURL ? `<a class="main-button" href="${project.demoURL}" target="_blank" rel="noopener noreferrer" >Ver Demo</a>` : ""}
                </div>
            </article>
        `;
    }).join("");
    projectsContainer.innerHTML = projs;
}

export { projectsLists };