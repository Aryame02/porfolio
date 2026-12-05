# Portfolio personal — Daniel Rojas López

Portfolio personal desarrollado con HTML, CSS y JavaScript. Reúne información profesional, proyectos, recursos de desarrollo web y guías rápidas de HTML, CSS y JavaScript.

## Demo

- **Portfolio publicado:** [aryame02.github.io/porfolio](https://aryame02.github.io/porfolio/)
- **Repositorio:** [Aryame02/porfolio](https://github.com/Aryame02/porfolio)

## Contenido

- **Inicio** (`index.html`): presentación, habilidades, proyectos y acceso a las cheatsheets.
- **Sobre mí** (`about.html`): experiencia profesional, educación y enfoque de trabajo.
- **Recursos** (`recursos.html`): documentación, herramientas y referencias organizadas por categorías filtrables.
- **Contacto** (`contacto.html`): formulario de contacto.
- **Cheatsheets** (`cheatsheet-html.html`, `cheatsheet-css.html` y `cheatsheet-js.html`): guías de consulta con navegación por secciones.

## Funcionalidades

- Diseño adaptable a móvil, tableta y escritorio.
- Menú de navegación móvil.
- Tema claro y oscuro; la preferencia se conserva en el navegador.
- Widget meteorológico basado en la ubicación del navegador.
- Habilidades y proyectos generados desde módulos de datos.
- Filtro de recursos por categoría.
- Formulario de contacto gestionado mediante FormSubmit.

## Tecnologías e integraciones

- HTML5 y CSS3, con hojas compartidas y estilos específicos por página.
- JavaScript vanilla con módulos ES.
- [WeatherAPI](https://www.weatherapi.com/) para consultar el tiempo.
- [FormSubmit](https://formsubmit.co/) para procesar el formulario de contacto.
- [Servor](https://www.npmjs.com/package/servor) como servidor local de desarrollo.
- GitHub Pages para publicar el sitio.

## Ejecución local

Necesitas Node.js y npm. Desde la carpeta raíz del proyecto, ejecuta:

```bash
npm install
npm start
```

`npm start` inicia Servor con recarga automática. Abre en el navegador la dirección local que muestra la terminal. Es importante servir el proyecto por HTTP y no abrir directamente los HTML como archivos, porque la aplicación utiliza módulos JavaScript.

## Estructura

```text
.
├── index.html
├── about.html
├── recursos.html
├── contacto.html
├── cheatsheet-html.html
├── cheatsheet-css.html
├── cheatsheet-js.html
├── css/
│   ├── reset.css
│   ├── vars.css
│   ├── styles.css
│   └── hojas específicas por página
├── js/
│   ├── main.js
│   ├── data/
│   ├── templates/
│   └── utils/
├── sprint_feature_docs/
└── package.json
```

## Notas sobre las integraciones

- El widget del tiempo requiere conexión a internet y permiso de geolocalización. Si el permiso se deniega o la API no está disponible, el sitio muestra un mensaje.
- La clave de WeatherAPI está en el código cliente por un requisito del proyecto. Por tanto, es pública y no debe considerarse un secreto.
- El formulario envía los datos a un servicio externo, FormSubmit; el proyecto no tiene backend propio.

