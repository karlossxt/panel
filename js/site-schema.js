/* ============================================
   PANEL TEMPLATE — Schema de páginas editables
   Define las páginas y sus campos editables del
   sitio público. Cada página usa selectores CSS
   que deben existir en el HTML de tu sitio.

   Cómo usar:
   1. Duplica este archivo en tu proyecto
      (js/site-schema.js).
   2. Cambia 'home' por tus páginas reales.
   3. Para cada campo define:
      - key:       identificador único
      - label:     etiqueta del formulario
      - type:      text | textarea | url
      - apply:     text | html | src | href | placeholder
                   background | mailto | list
      - selector:  CSS del elemento(s) a editar en el sitio
      - default:   valor actual (lo que muestra el sitio hoy)
   ============================================ */

(function() {
    function field(key, label, type, apply, selector, defaultValue) {
        return { key: key, label: label, type: type, apply: apply, selector: selector, default: defaultValue || '' };
    }

    var pages = {

        home: {
            id: 'home',
            label: 'Inicio',
            file: 'index.html',
            fields: [
                field('hero_title', 'Titulo del hero', 'textarea', 'html', '.hero-overlay h1', 'Tu sitio.<br>Tu mensaje.'),
                field('hero_subtitle', 'Subtitulo del hero', 'text', 'text', '.hero-overlay p', 'Bienvenido a tu nuevo sitio'),
                field('hero_cta', 'Texto boton', 'text', 'text', '.hero-overlay a.btn-primary', 'Descubrir'),
                field('cta_url', 'URL boton', 'url', 'href', '.hero-overlay a.btn-primary', 'explora.html')
            ]
        },

        sobre: {
            id: 'sobre',
            label: 'Sobre Nosotros',
            file: 'sobre.html',
            fields: [
                field('page_title', 'Titulo de la pagina', 'text', 'text', 'main h1', 'SOBRE NOSOTROS'),
                field('intro', 'Introduccion', 'textarea', 'text', '.about-intro p', 'Cuenta brevemente quien eres y que haces.')
            ]
        },

        contacto: {
            id: 'contacto',
            label: 'Contacto',
            file: 'contacto.html',
            fields: [
                field('page_title', 'Titulo de la pagina', 'text', 'text', '.contact-container h1', 'Contacto'),
                field('box_text', 'Texto de contacto', 'textarea', 'html', '.contact-box p', 'Escribenos, nos encantaria escucharte.'),
                field('box_email', 'Email de contacto', 'text', 'mailto', '.contact-box h3 a', 'hola@tusitio.com')
            ]
        }
    };

    var byFile = {};
    Object.keys(pages).forEach(function(id) {
        byFile[pages[id].file] = id;
    });

    window.WhiteBoxSiteSchema = {
        pages: pages,
        getByFile: function(file) {
            var id = byFile[file];
            return id ? pages[id] : null;
        },
        getById: function(id) {
            return pages[id] || null;
        },
        all: function() {
            return Object.keys(pages).map(function(id) { return pages[id]; });
        }
    };
})();