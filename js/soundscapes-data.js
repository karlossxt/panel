/* ============================================
   PANEL TEMPLATE — Ejemplo de datos (soundscapes)
   Reemplaza este contenido con los datos reales
   de tu proyecto.
   ============================================ */

var soundscapesDataDefault = [
    {
        id: "ejemplo-1",
        title: "Tu primera cancion",
        artist: "Artista Ejemplo",
        cover: "https://placehold.co/400x400/1a1a1a/ffffff?text=Cancion",
        spotifyUrl: "https://open.spotify.com/track/XXXXXXXXXXXX",
        playlist: "Mi Playlist",
        duration: 180,
        published: true,
        order: 1
    }
];

(function() {
    var BACKSTAGE_KEY = 'backstage_soundscapes_data';
    var LEGACY_KEY = 'wbox_soundscapes_data';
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
    soundscapesData = (data && data.length) ? data : soundscapesDataDefault;
})();

window.WhiteBoxSoundscapes = window.WhiteBoxSoundscapes || {};
window.WhiteBoxSoundscapes.lastSource = null;
window.WhiteBoxSoundscapes.lastError = null;

function whiteBoxSoundscapesGetLocal() {
    return (window.soundscapesData || soundscapesDataDefault || [])
        .filter(function(s) { return s.published === true || s.published === 'true'; })
        .sort(function(a, b) { return (a.order || 999) - (b.order || 999); });
}

window.WhiteBoxSoundscapes.loadPublished = function() {
    var sb = window.getSupabaseClient();
    if (!sb) {
        window.WhiteBoxSoundscapes.lastSource = 'local';
        window.WhiteBoxSoundscapes.lastError = 'Supabase client no disponible';
        return Promise.resolve(whiteBoxSoundscapesGetLocal());
    }

    return sb.from('soundscapes').select('*').eq('published', true).order('order', { ascending: true }).then(function(response) {
        var items = response.data || [];
        window.WhiteBoxSoundscapes.lastSource = 'supabase';
        window.WhiteBoxSoundscapes.lastError = null;

        if (items.length > 0) {
            items = items.map(function(item) { return { id: item.id || item._id, ...item }; });
            return items.sort(function(a, b) { return (a.order || 999) - (b.order || 999); });
        }

        window.WhiteBoxSoundscapes.lastSource = 'fallback';
        window.WhiteBoxSoundscapes.lastError = null;
        return whiteBoxSoundscapesGetLocal();
    }).catch(function(err) {
        console.error('[WhiteBoxSoundscapes] Error consultando Supabase:', err);
        window.WhiteBoxSoundscapes.lastSource = 'fallback';
        window.WhiteBoxSoundscapes.lastError = err && err.message ? err.message : 'Error de Supabase';
        return whiteBoxSoundscapesGetLocal();
    });
};