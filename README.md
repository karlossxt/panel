# Backstage Panel Template

Plantilla clonable del panel de administración "Backstage Studio" (supabase + vanilla JS) para reutilizarla en cualquier sitio web estático.

## Estructura

```
panel-template/
├── backstage/                 → Panel de administración (código genérico)
│   ├── auth/                  → admin-config.js, auth-guard.js (login + protección)
│   ├── components/            → sidebar.js, header.js (genéricos)
│   ├── controllers/           → lógica por sección
│   ├── datasources/           → supabase/ y local/ (persistencia)
│   ├── models/                → Modelos (story, soundscape, interview...)
│   ├── repositories/          → BaseRepository + repos por tipo
│   ├── services/              → Servicios (import/migración)
│   ├── templates/             → Partiales HTML
│   ├── views/                 → Vistas por sección
│   ├── css/                   → backstage.css (estilos del panel)
│   ├── login.html             → Login (Supabase auth)
│   └── index.html             → Panel principal
├── js/                        → Config + datos compartidos con el sitio
│   ├── panel.config.js        → ⭐ ÚNICO ARCHIVO A EDITAR
│   ├── supabase-config.js     → Crea el cliente Supabase (lee del config)
│   ├── site-schema.js         → Páginas y campos editables del sitio
│   ├── stories-data.js        → Datos de ejemplo (historias)
│   ├── soundscapes-data.js    → Datos de ejemplo (soundscapes)
│   ├── interviews-data.js     → Datos de ejemplo (entrevistas)
│   ├── site-content.js        → Contenido por página
│   └── site-config.js         → Config del sitio
├── supabase-setup-template.sql → Script SQL (tablas + RLS + storage)
└── README.md
```

## Cómo clonarlo a tu proyecto

### 1. Copia los archivos
Copia `backstage/` y `js/` a la raíz de tu sitio web, junto a tus páginas HTML (tu `index.html`, etc.). El panel asume esta estructura de carpetas: `backstage/` y `js/` al mismo nivel.

### 2. Crea tu proyecto Supabase
1. Crea un proyecto nuevo en [Supabase](https://supabase.com).
2. Ve a **SQL Editor**, pega el contenido de `supabase-setup-template.sql` y ejecútalo. Esto crea:
   - Las 6 tablas: `stories`, `soundscapes`, `interviews`, `gallery`, `site_content`, `site_config`
   - RLS + policies (lectura pública, escritura solo autenticados)
   - Bucket público `images`
   - Filas base de `site_config` y `site_content`
3. Ve a **Authentication → Users** y crea los usuarios que administrarán el sitio.

### 3. Edita `js/panel.config.js`
Único archivo a configurar:

```js
brand: {
    name: 'Tu Sitio',
    logo: '../logo.png',           // pon tu logo en la raíz del sitio
    footer: 'Built for Tu Sitio'
},
supabase: {
    url: 'https://TU-PROYECTO.supabase.co',   // Settings → API → Project URL
    anonKey: 'TU-ANON-KEY',                    // Settings → API → anon public key
    resetPasswordRedirect: 'https://tusitio.com/backstage/reset-password.html'
},
adminUids: [
    'TU-UID-USUARIO-1'                        // UUID de tus usuarios Supabase
],
collections: {
    stories_data:        { table: 'stories',      key: 'stories_data' },
    soundscapes_data:    { table: 'soundscapes',  key: 'soundscapes_data' },
    interviews_data:     { table: 'interviews',   key: 'interviews_data' },
    gallery_events_data: { table: 'gallery',      key: 'gallery_events_data' },
    site_content:        { table: 'site_content', key: 'site_content' },
    site_config:         { table: 'site_config',  key: 'site_config' }
}
```

> Puedes renombrar las tablas en Supabase y cambiar el mapeo en `collections` sin tocar el resto del código.

### 4. Adapta `js/site-schema.js`
Define las páginas de TU sitio y qué elementos editables tiene cada una (selectores CSS). Sigue el formato documentado dentro del propio archivo.

### 5. Reemplaza los datos de ejemplo
Los archivos `js/stories-data.js`, `js/soundscapes-data.js`, `js/interviews-data.js` traen datos placeholder. Sustitúyelos por los datos reales de tu sitio (o deja las tablas de Supabase vacías y crea el contenido desde el panel).

### 6. Sube y prueba
- `backstage/index.html` — login del panel
- `backstage/login.html` — inicio de sesión
- Entra con un usuario listado en `adminUids` y haz un cambio de prueba.

## Características del panel
- **Login con Supabase Auth** + control de acceso por `adminUids`.
- **Secciones**: Dashboard, Inicio (páginas/schema), Soundscapes, Historias, Entrevistas, Galería, Configuración.
- **Persistencia**: Supabase (Postgres) con fallback a `localStorage` si no hay conexión.
- **Migración automática**: importa datos antiguos de `localStorage` a Supabase.
- **Subida de imágenes** al bucket público `images`.
- **Multi-pestaña**: detecta cambios externos y refresca la vista activa.

## Notas
- El orden de carga de scripts en `backstage/index.html` es crítico: el SDK de Supabase y `js/panel.config.js` deben cargar antes que `auth/` y `app.js`.
- El script SQL es re-ejecutable (borra y recrea tablas/policies) — no lo ejecutes si ya tienes datos en las tablas.