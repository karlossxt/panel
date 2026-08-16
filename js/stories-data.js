/* ============================================
   PANEL TEMPLATE — Ejemplo de datos (stories)
   Reemplaza este contenido con los datos reales
   de tu proyecto, o deja las tablas vacías en
   Supabase y crea el contenido desde el panel.
   ============================================ */

var storiesDataDefault = [
    {
        id: "story-1",
        title: "Mi primera historia",
        author: "Autor Ejemplo",
        location: "Ciudad, PAIS",
        image: "imagen.jpg",
        excerpt: "Un resumen breve de la historia.",
        content: "Contenido completo de la historia.\n\nPuedes usar varias lineas.",
        relatedSong: "Artista - Cancion",
        status: "published",
        featured: false,
        order: 1,
        initialLikes: 0,
        date: "Enero 2026"
    }
];

(function() {
    var BACKSTAGE_KEY = 'backstage_stories_data';
    var LEGACY_KEY = 'wbox_stories_data';
    var data = null;
    try {
        var saved = localStorage.getItem(BACKSTAGE_KEY);
        if (saved) { data = JSON.parse(saved); }
    } catch (e) { data = null; }
    if (!data || !data.length) {
        try {
            var legacy = localStorage.getItem(LEGACY_KEY);
            if (legacy) { data = JSON.parse(legacy); }
        } catch (e) { data = null; }
    }
    storiesData = (data && data.length) ? data : storiesDataDefault;
})();

window.WhiteBoxStories = window.WhiteBoxStories || {};
window.WhiteBoxStories.lastSource = null;
window.WhiteBoxStories.lastError = null;

function whiteBoxStoriesGetLocal() {
    return (window.storiesData || storiesDataDefault || [])
        .filter(function(s) { return s.status === 'published'; })
        .sort(function(a, b) { return (a.order || 999) - (b.order || 999); });
}

window.WhiteBoxStories.loadPublished = function() {
    var sb = window.getSupabaseClient();
    if (!sb) {
        window.WhiteBoxStories.lastSource = 'local';
        window.WhiteBoxStories.lastError = 'Supabase client no disponible';
        return Promise.resolve(whiteBoxStoriesGetLocal());
    }

    return sb.from('stories').select('*').eq('status', 'published').order('order', { ascending: true }).then(function(response) {
        var items = response.data || [];
        window.WhiteBoxStories.lastSource = 'supabase';
        window.WhiteBoxStories.lastError = null;

        if (items.length > 0) {
            items = items.map(function(item) { return { id: item.id || item.slug || item._id, ...item }; });
            return items.sort(function(a, b) { return (a.order || 999) - (b.order || 999); });
        }

        window.WhiteBoxStories.lastSource = 'fallback';
        window.WhiteBoxStories.lastError = null;
        return whiteBoxStoriesGetLocal();
    }).catch(function(err) {
        console.error('[WhiteBoxStories] Error consultando Supabase:', err);
        window.WhiteBoxStories.lastSource = 'fallback';
        window.WhiteBoxStories.lastError = err && err.message ? err.message : 'Error de Supabase';
        return whiteBoxStoriesGetLocal();
    });
};