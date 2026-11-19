import { skills } from "../data/skills.js";

const getSkills = () => {
    const skillSection = document.querySelector("#skills");
    if (skillSection) {
        const skillsDominadas = skills.filter((skill) => skill.state === "dominada");
        const skillCards = skillsDominadas.map((skill) =>
            `
                <div class="skill-card">
                    <img src="${skill.icon}" alt="Logo de la skill ${skill.name}">
                    <h2>${skill.name.toUpperCase()}</h2>
                    <h3>${skill.level.toUpperCase()}</h3>
                    <p>${skill.description}</p>
                    <ul>${skill.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
                </div>
            `
        );
        skillSection.innerHTML = `<h2 class="title">Skills</h2><article class="skills-container">${skillCards.join("")}</article>`;
    }
};

export { getSkills };