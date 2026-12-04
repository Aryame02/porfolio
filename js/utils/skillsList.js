import { skills } from "../data/skills.js";

const getSkills = () => {
    const skillSection = document.querySelector("#skills");
    if (skillSection) {
        const skillsDominadas = skills.filter((skill) => skill.state === "dominada");
        //Las imágenes no tienen alt porque son decorativas y no aportan información relevante, ya sale de por sí el nombre
        const skillCards = skillsDominadas.map((skill) =>
            `
                <div class="skill-card">
                    <img src="${skill.icon}" alt="">
                    <h2>${skill.name.toUpperCase()}</h2>
                    <h3>${skill.level.toUpperCase()}</h3>
                    <p>${skill.description}</p>
                    <ul>${skill.tags.map((tag) => `<li class="tag">${tag}</li>`).join("")}</ul>
                </div>
            `
        );
        skillSection.innerHTML = `<h2 class="title">Skills</h2><article class="skills-container">${skillCards.join("")}</article>`;
    }
};

export { getSkills };