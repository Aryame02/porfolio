const resources = [
  {
    category: "Documentación Oficial",
    items: [
      {
        title: "MDN Web Docs",
        url: "https://developer.mozilla.org/",
        icon: "https://cdn.simpleicons.org/mdnwebdocs/000000",
        note: "Referencia técnica de referencia para HTML, CSS, JavaScript y APIs web."
      },
      {
        title: "MDN Web Docs (Español)",
        url: "https://developer.mozilla.org/es/",
        icon: "https://cdn.simpleicons.org/mdnwebdocs/000000",
        note: "Versión en español de la documentación de MDN para consultas rápidas en tu idioma."
      },
      {
        title: "W3C Specifications",
        url: "https://www.w3.org/TR/",
        icon: "https://cdn.simpleicons.org/html5/E34F26",
        note: "Estándares y especificaciones oficiales de tecnologías web."
      },
      {
        title: "Can I Use",
        url: "https://caniuse.com/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Compatibilidad de características HTML, CSS y JS entre navegadores."
      },
      {
        title: "DevDocs",
        url: "https://devdocs.io/",
        icon: "https://cdn.simpleicons.org/mdnwebdocs/000000",
        note: "Agregador rápido de documentación técnica con búsqueda unificada."
      },
      {
        title: "Form Submit (MDN)",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit",
        icon: "https://cdn.simpleicons.org/html5/E34F26",
        note: "Documentación sobre el envío y manejo de formularios en la web."
      }
    ]
  },
  {
    category: "Aprendizaje",
    items: [
      {
        title: "freeCodeCamp",
        url: "https://www.freecodecamp.org/",
        icon: "https://cdn.simpleicons.org/freecodecamp/0A0A23",
        note: "Rutas prácticas y proyectos guiados de desarrollo web."
      },
      {
        title: "JavaScript.info",
        url: "https://javascript.info/",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
        note: "Tutorial profundo y estructurado de JavaScript moderno desde las bases."
      },
      {
        title: "CSS-Tricks",
        url: "https://css-tricks.com/",
        icon: "https://cdn.simpleicons.org/css/663399",
        note: "Guías, artículos y trucos prácticos de CSS y frontend."
      },
      {
        title: "CSS-Tricks: A Complete Guide to Flexbox",
        url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
        icon: "https://cdn.simpleicons.org/css/663399",
        note: "Chuleta visual de referencia para propiedades y alineación con Flexbox."
      },
      {
        title: "Web.dev",
        url: "https://web.dev/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Guías de rendimiento, buenas prácticas modernas y arquitectura web de Google."
      },
      {
        title: "Frontend Masters",
        url: "https://frontendmasters.com/",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
        note: "Cursos en vídeo avanzados impartidos por especialistas de la industria."
      },
      {
        title: "W3Schools",
        url: "https://www.w3schools.com/",
        icon: "https://cdn.simpleicons.org/html5/E34F26",
        note: "Ejemplos rápidos e interactivos para consultar sintaxis básica de HTML, CSS y JS."
      },
      {
        title: "Flexbox Froggy",
        url: "https://flexboxfroggy.com/#es",
        icon: "https://cdn.simpleicons.org/css/663399",
        note: "Juego interactivo para practicar Flexbox resolviendo niveles de posicionamiento."
      },
      {
        title: "CSS Diner",
        url: "https://flukeout.github.io/",
        icon: "https://cdn.simpleicons.org/css/663399",
        note: "Juego práctico para dominar selectores CSS nivel a nivel."
      }
    ]
  },
  {
    category: "Herramientas",
    items: [
      {
        title: "VS Code",
        url: "https://code.visualstudio.com/",
        icon: "https://cdn.simpleicons.org/github/181717",
        note: "Editor de código extensible con ecosistema amplio para desarrollo web."
      },
      {
        title: "GitHub",
        url: "https://github.com/",
        icon: "https://cdn.simpleicons.org/github/181717",
        note: "Control de versiones con Git, repositorios y colaboración en código."
      },
      {
        title: "CodePen",
        url: "https://codepen.io/",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
        note: "Entorno rápido en el navegador para prototipar y probar HTML, CSS y JS."
      },
      {
        title: "Figma",
        url: "https://www.figma.com/",
        icon: "https://cdn.simpleicons.org/figma/F24E1E",
        note: "Diseño de interfaces, prototipado y sistemas de diseño colaborativos."
      },
      {
        title: "Icônes",
        url: "https://icones.js.org/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Buscador y explorador de colecciones de iconos SVG para proyectos web."
      },
      {
        title: "Netlify",
        url: "https://www.netlify.com/",
        icon: "https://cdn.simpleicons.org/netlify/00C7B7",
        note: "Despliegue continuo y alojamiento de sitios y aplicaciones frontend."
      },
      {
        title: "CSS Gradient",
        url: "https://cssgradient.io/",
        icon: "https://cdn.simpleicons.org/css/663399",
        note: "Generador visual de degradados lineales y radiales con código CSS listo para copiar."
      },
      {
        title: "CSS Portal - Flexbox Generator",
        url: "https://www.cssportal.com/css-flexbox-generator/",
        icon: "https://cdn.simpleicons.org/css/663399",
        note: "Generador visual para probar configuraciones de Flexbox y exportar su CSS."
      },
      {
        title: "Photopea",
        url: "https://www.photopea.com/",
        icon: "https://cdn.simpleicons.org/figma/F24E1E",
        note: "Editor gráfico online para editar PSD e imágenes directamente desde el navegador."
      }
    ]
  },
  {
    category: "Accesibilidad",
    items: [
      {
        title: "WCAG Guidelines",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        icon: "https://cdn.simpleicons.org/html5/E34F26",
        note: "Pautas oficiales de accesibilidad para el contenido web (WAI / W3C)."
      },
      {
        title: "WebAIM",
        url: "https://webaim.org/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Recursos, guías prácticas y comprobadores de accesibilidad y contraste."
      },
      {
        title: "WAVE Tool",
        url: "https://wave.webaim.org/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Herramienta de evaluación visual para detectar barreras de accesibilidad en páginas."
      },
      {
        title: "Axe DevTools",
        url: "https://www.deque.com/axe/devtools/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Extensión de auditoría de accesibilidad integrada en las herramientas del navegador."
      }
    ]
  },
  {
    category: "Blogs & Comunidades",
    items: [
      {
        title: "Smashing Magazine",
        url: "https://www.smashingmagazine.com/",
        icon: "https://cdn.simpleicons.org/rss/FFA500",
        note: "Artículos técnicos en profundidad sobre UX, diseño, CSS, rendimiento y frontend."
      },
      {
        title: "A List Apart",
        url: "https://alistapart.com/",
        icon: "https://cdn.simpleicons.org/rss/FFA500",
        note: "Ensayos y artículos sobre estándares web, diseño y experiencia de usuario."
      },
      {
        title: "Dev.to",
        url: "https://dev.to/",
        icon: "https://cdn.simpleicons.org/rss/FFA500",
        note: "Comunidad de desarrolladores con artículos prácticos y debates cotidianos."
      },
      {
        title: "Stack Overflow",
        url: "https://stackoverflow.com/",
        icon: "https://cdn.simpleicons.org/stackoverflow/F58025",
        note: "Comunidad de preguntas y respuestas técnicas para resolver errores y dudas concretas."
      },
      {
        title: "Frontend Focus",
        url: "https://frontendfocused.com/",
        icon: "https://cdn.simpleicons.org/rss/FFA500",
        note: "Boletín semanal curado con novedades, artículos y herramientas frontend."
      }
    ]
  },
  {
    category: "Inspiración & Design",
    items: [
      {
        title: "Awwwards",
        url: "https://www.awwwards.com/",
        icon: "https://cdn.simpleicons.org/figma/F24E1E",
        note: "Vitrina de diseño web, animaciones y dirección de arte."
      },
      {
        title: "Dribbble",
        url: "https://dribbble.com/",
        icon: "https://cdn.simpleicons.org/dribbble/EA4C89",
        note: "Inspiración visual de UI, ilustración y diseño de producto."
      },
      {
        title: "Behance",
        url: "https://www.behance.net/",
        icon: "https://cdn.simpleicons.org/behance/1769FF",
        note: "Portafolios creativos y casos de estudio de diseño gráfico, branding y UI."
      },
      {
        title: "Coolors",
        url: "https://coolors.co/",
        icon: "https://cdn.simpleicons.org/figma/F24E1E",
        note: "Generador y explorador rápido de paletas cromáticas."
      },
      {
        title: "Google Fonts",
        url: "https://fonts.google.com/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Catálogo tipográfico gratuito listo para integrar en proyectos web."
      },
      {
        title: "Design.com",
        url: "https://www.design.com/es-es",
        icon: "https://cdn.simpleicons.org/figma/F24E1E",
        note: "Plataforma de generación de recursos gráficos y diseño de marca."
      },
      {
        title: "Flaticon",
        url: "https://www.flaticon.es/",
        icon: "https://cdn.simpleicons.org/figma/F24E1E",
        note: "Repositorio de iconos en múltiples estilos y formatos."
      }
    ]
  },
  {
    category: "APIs & Integraciones",
    items: [
      {
        title: "PokéAPI v2",
        url: "https://pokeapi.co/v2",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Documentación e información de la API REST de Pokémon; respeta el uso razonable y cachea las respuestas."
      },
      {
        title: "WeatherAPI",
        url: "https://www.weatherapi.com/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Datos meteorológicos actuales, pronósticos e históricos; requiere una clave API."
      },
      {
        title: "Open-Meteo",
        url: "https://open-meteo.com/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Pronósticos y datos meteorológicos históricos; acceso sin clave para uso no comercial."
      },
      {
        title: "FormSubmit.co",
        url: "https://formsubmit.co/",
        icon: "https://cdn.simpleicons.org/html5/E34F26",
        note: "Servicio para recibir envíos de formularios HTML y reenviarlos al correo configurado, sin crear un backend propio."
      },
      {
        title: "Nominatim (OpenStreetMap)",
        url: "https://nominatim.openstreetmap.org/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "API de geocodificación directa e inversa; el servicio público limita a 1 petición por segundo y requiere identificar la aplicación y atribuir los datos."
      },
      {
        title: "Pokémon TCG API",
        url: "https://docs.pokemontcg.io/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "API para consultar cartas y colecciones de Pokémon TCG; la clave es opcional, pero aumenta los límites."
      },
      {
        title: "Scryfall API",
        url: "https://scryfall.com/docs/api",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "Datos de cartas y sets de Magic: The Gathering; respeta sus límites y requisitos de cabeceras."
      },
      {
        title: "YGOPRODeck API",
        url: "https://ygoprodeck.com/api-guide/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "API v7 para consultar cartas de Yu-Gi-Oh!; cachea las respuestas y respeta sus límites."
      },
      {
        title: "Lorcana API",
        url: "https://lorcana-api.com/",
        icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
        note: "API comunitaria y no oficial para consultar cartas de Disney Lorcana."
      },
      {
        title: "BoardGameGeek XML API2",
        url: "https://boardgamegeek.com/wiki/page/BGG_XML_API2",
        icon: "https://cdn.simpleicons.org/boardgamegeek/4285F4",
        note: "Documentación de la API XML de BoardGameGeek para consultar juegos, expansiones y colecciones."
      },
      {
        title: "IGDB API",
        url: "https://api-docs.igdb.com/",
        icon: "https://cdn.simpleicons.org/twitch/9146FF",
        note: "Catálogo de videojuegos que incluye plataformas PlayStation; requiere OAuth de Twitch y credenciales gestionadas en servidor."
      }
    ]
  }
];

export { resources };