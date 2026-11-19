const skills = [
  // DOMINADAS
  {
    name: "HTML5",
    icon: "https://cdn.simpleicons.org/html5/E34F26",
    state: "dominada",
    level: "avanzado",
    description: "Estructura semántica, accesible (a11y) y optimizada para SEO en plataformas web multi-región.",
    tags: ["Semantic HTML", "Accessibility", "SEO"]
  },
  {
    name: "CSS3",
    icon: "https://cdn.simpleicons.org/css/663399",
    state: "dominada",
    level: "avanzado",
    description: "Maquetación responsive mobile-first, sistemas de diseño, variables CSS y gestión de viewports en entornos embebidos (iframe/PAM).",
    tags: ["Flexbox", "Grid", "CSS Variables", "Responsive"]
  },
  {
    name: "JavaScript",
    icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
    state: "dominada",
    level: "avanzado",
    description: "ES6+, arquitectura modular, manipulación del DOM, asincronía e integración con APIs de negocio.",
    tags: ["ES6+", "Async/Await", "DOM", "Modular JS"]
  },
  {
    name: "React",
    icon: "https://cdn.simpleicons.org/react/61DAFB",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Desarrollo de interfaces complejas en React 18, hooks personalizados, componentes reutilizables y renderizado en tiempo real.",
    tags: ["React 18", "Hooks", "Components", "SPA"]
  },
  {
    name: "TypeScript",
    icon: "https://cdn.simpleicons.org/typescript/3178C6",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Tipado estático estricto para componentes TSX y contratos de API en productos B2B de alta disponibilidad.",
    tags: ["Types", "Interfaces", "TSX", "Maintainability"]
  },
  {
    name: "Redux",
    icon: "https://cdn.simpleicons.org/redux/764ABC",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Gestión de estado global compartido, selectores y sincronización con brokers de datos en tiempo real.",
    tags: ["State Management", "Store", "Selectors"]
  },
  {
    name: "Lit",
    icon: "https://cdn.simpleicons.org/lit/324FFF",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Creación e integración de Web Components ligeros y encapsulados para migraciones progresivas en sistemas enterprise.",
    tags: ["Web Components", "Shadow DOM", "Custom Elements"]
  },
  {
    name: "styled-components",
    icon: "https://cdn.simpleicons.org/styledcomponents/DB7093",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Estilizado dinámico basado en props y tokens de diseño dentro de ecosistemas React.",
    tags: ["CSS-in-JS", "Design Tokens", "Theming"]
  },
  {
    name: "Postman",
    icon: "https://cdn.simpleicons.org/postman/FF6C37",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Pruebas y validación de endpoints REST, payloads regulados (DGOJ/KYC) y contratos con servicios de negocio.",
    tags: ["REST API", "Payloads", "Testing APIs"]
  },
  {
    name: "Jest",
    icon: "https://cdn.simpleicons.org/jest/C21325",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Tests unitarios y de integración de componentes, mocking y control de cobertura en pipelines CI.",
    tags: ["Jest", "Testing Library", "Unit Tests"]
  },
  {
    name: "Git",
    icon: "https://cdn.simpleicons.org/git/F05032",
    state: "dominada",
    level: "avanzado",
    description: "Control de versiones, estrategias de ramas, resolución de conflictos y trabajo colaborativo.",
    tags: ["Git", "Version Control", "Branching"]
  },
  {
    name: "GitLab",
    icon: "https://cdn.simpleicons.org/gitlab/FC6D26",
    state: "dominada",
    level: "avanzado",
    description: "Flujo de Merge Requests, code reviews formales, CI/CD y gestión de más de 30 releases a producción.",
    tags: ["GitLab CI/CD", "Code Review", "Releases"]
  },
  {
    name: "Storybook",
    icon: "https://cdn.simpleicons.org/storybook/FF4785",
    state: "dominada",
    level: "intermedio",
    description: "Documentación visual de estados de componentes, validación de variantes UI y revisiones de accesibilidad.",
    tags: ["UI Documentation", "Design System", "a11y"]
  },
  {
    name: "Figma",
    icon: "https://cdn.simpleicons.org/figma/F24E1E",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Traducción precisa de especificaciones de diseño, design tokens, espaciados y paridad responsive mobile/desktop.",
    tags: ["UI/UX", "Design Tokens", "Specs"]
  },
  {
    name: "Webpack",
    icon: "https://cdn.simpleicons.org/webpack/8DD6F9",
    state: "dominada",
    level: "intermedio",
    description: "Configuración, mantenimiento y optimización de empaquetado de módulos en aplicaciones web complejas.",
    tags: ["Bundling", "Build Tools", "Babel"]
  },
  {
    name: "Docker",
    icon: "https://cdn.simpleicons.org/docker/2496ED",
    state: "dominada",
    level: "intermedio",
    description: "Contenedorización y entornos locales reproducibles junto a flujos de despliegue y orquestación.",
    tags: ["Containers", "Docker Compose", "DevOps"]
  },
  {
    name: "Google Tag Manager",
    icon: "https://cdn.simpleicons.org/googletagmanager/246FDB",
    state: "dominada",
    level: "intermedio-avanzado",
    description: "Instrumentación y refactorización de analítica web y eventos de usuario.",
    tags: ["Analytics", "GTM", "Tracking"]
  },

  // EN PROGRESO (Bootcamp Full Stack con IA - The Bridge)
  {
    name: "Node.js",
    icon: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
    state: "en progreso",
    level: "intermedio",
    description: "Desarrollo de servidores backend, gestión de procesos asíncronos y arquitectura del lado del servidor.",
    tags: ["Backend", "Runtime", "Server-side"]
  },
  {
    name: "Express",
    icon: "https://cdn.simpleicons.org/express/888888",
    state: "en progreso",
    level: "intermedio",
    description: "Creación de APIs RESTful, enrutamiento, middlewares de validación, seguridad y manejo de archivos.",
    tags: ["REST API", "Middlewares", "Routing"]
  },
  {
    name: "MongoDB",
    icon: "https://cdn.simpleicons.org/mongodb/47A248",
    state: "en progreso",
    level: "intermedio",
    description: "Modelado y persistencia de datos NoSQL orientados a documentos con MongoDB y Mongoose.",
    tags: ["NoSQL", "Documents", "Mongoose"]
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.simpleicons.org/postgresql/4169E1",
    state: "en progreso",
    level: "intermedio",
    description: "Diseño de bases de datos relacionales, consultas SQL, relaciones y ORMs.",
    tags: ["SQL", "Relational DB", "ORM"]
  },
  {
    name: "Firebase",
    icon: "https://cdn.simpleicons.org/firebase/DD2C00",
    state: "en progreso",
    level: "básico-intermedio",
    description: "Arquitecturas serverless, autenticación y servicios en la nube para aplicaciones web.",
    tags: ["Serverless", "BaaS", "Cloud"]
  },
  {
    name: "Socket.io",
    icon: "https://cdn.simpleicons.org/socketdotio/888888",
    state: "en progreso",
    level: "básico-intermedio",
    description: "Comunicación bidireccional en tiempo real basada en eventos entre cliente y servidor.",
    tags: ["WebSockets", "Realtime", "Events"]
  },
  {
    name: "Stripe",
    icon: "https://cdn.simpleicons.org/stripe/635BFF",
    state: "en progreso",
    level: "básico-intermedio",
    description: "Integración de pasarelas de pago online, flujos de cobro y webhooks.",
    tags: ["Payments", "Webhooks", "Checkout"]
  },
  {
    name: "Swagger",
    icon: "https://cdn.simpleicons.org/swagger/85EA2D",
    state: "en progreso",
    level: "intermedio",
    description: "Documentación y especificación de APIs REST.",
    tags: ["API Docs", "OpenAPI"]
  },
  {
    name: "Cypress",
    icon: "https://cdn.simpleicons.org/cypress/69D3A7",
    state: "en progreso",
    level: "básico-intermedio",
    description: "Pruebas automatizadas End-to-End (E2E) sobre flujos completos de usuario.",
    tags: ["E2E Testing", "QA", "Automation"]
  },
  {
    name: "GitHub Actions",
    icon: "https://cdn.simpleicons.org/githubactions/2088FF",
    state: "en progreso",
    level: "intermedio",
    description: "Automatización de workflows de integración y despliegue continuo en GitHub.",
    tags: ["CI/CD", "Automation", "Workflows"]
  },
  {
    name: "Vercel",
    icon: "https://cdn.simpleicons.org/vercel/888888",
    state: "en progreso",
    level: "básico-intermedio",
    description: "Despliegue de aplicaciones frontend y fullstack con builds automáticos.",
    tags: ["Deploy", "Cloud", "Frontend"]
  },
  {
    name: "Sass",
    icon: "https://cdn.simpleicons.org/sass/CC6699",
    state: "en progreso",
    level: "intermedio",
    description: "Preprocesamiento CSS con variables, mixins y organización modular de estilos.",
    tags: ["SCSS", "Preprocessor", "CSS"]
  }
];

export { skills };