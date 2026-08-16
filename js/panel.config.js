/* ============================================
   PANEL TEMPLATE — Configuración central
   ÚNICO archivo que debes editar para clonar
   este panel a otro proyecto/sitio.

   Todas las credenciales, nombres de tablas y
   branding se leen desde aquí.
   ============================================ */

window.PanelConfig = {
    /* ----------------------------------------
       1. BRANDING
       ---------------------------------------- */
    brand: {
        name: 'Tu Sitio',                  // Nombre mostrado en el panel
        logo: '../logo.png',               // Ruta del logo (relativa a backstage/)
        footer: 'Built for Tu Sitio'
    },

    /* ----------------------------------------
       2. SUPABASE
       Obtén URL y anon key en:
       Supabase Dashboard > Settings > API
       ---------------------------------------- */
    supabase: {
        url: 'https://TU-PROYECTO.supabase.co',
        anonKey: 'TU-ANON-KEY',
        resetPasswordRedirect: 'https://tusitio.com/backstage/reset-password.html'
    },

    /* ----------------------------------------
       3. AUTENTICACIÓN
       UUID de los usuarios autorizados
       (Supabase Dashboard > Authentication > Users)
       ---------------------------------------- */
    adminUids: [
        '00000000-0000-0000-0000-000000000000'
    ],

    /* ----------------------------------------
       4. COLECCIONES / TABLAS
       Mapea la clave interna del panel a la
       tabla de Supabase correspondiente.
       Las claves son las que usan los
       repositorios como storageKey.
       ---------------------------------------- */
    collections: {
        stories_data:        { table: 'stories',      key: 'stories_data' },
        soundscapes_data:    { table: 'soundscapes',  key: 'soundscapes_data' },
        interviews_data:     { table: 'interviews',   key: 'interviews_data' },
        gallery_events_data: { table: 'gallery',      key: 'gallery_events_data' },
        site_content:        { table: 'site_content', key: 'site_content' },
        site_config:         { table: 'site_config',  key: 'site_config' }
    },

    /* Tablas ordenadas por el campo "order" al leer */
    orderedTables: ['stories', 'soundscapes', 'interviews', 'gallery'],

    /* ----------------------------------------
       5. SCHEMA DE PÁGINAS EDITABLES
       Se define en js/site-schema.js (mismo
       formato que el sitio público).
       ---------------------------------------- */
    siteSchemaFile: '../js/site-schema.js'
};