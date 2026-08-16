/* ============================================
   PANEL TEMPLATE — Ejemplo de datos (interviews)
   Reemplaza este contenido con los datos reales
   de tu proyecto.
   ============================================ */

var legacyInterviewsDefault = [
    {
        id: 'iv-ejemplo-1',
        num: 'VOL. 01',
        category: 'PORTADA / INDIE',
        title: 'El titulo de tu entrevista',
        excerpt: 'Una breve descripcion de la entrevista que aparecera en la tarjeta...',
        cta: 'LEER ENTREVISTA',
        ctaUrl: 'articulo.html',
        image: 'https://images.pexels.com/photos/1649691/pexels-photo-1649691.jpeg',
        published: true,
        order: 1
    }
];

(function() {
    var BACKSTAGE_KEY = 'backstage_interviews_data';
    var LEGACY_KEY = 'wbox_interviews_data';
    var data = null;

    try {
        var saved = localStorage.getItem(BACKSTAGE_KEY);
        if (saved) data = JSON.parse(saved);
    } catch (e) { data = null; }

    if (!data || !data.length) {
        try {
            var legacy = localStorage.getItem(LEGACY_KEY);
            if (legacy) data = JSON.parse(legacy);
        } catch (e) { data = null; }
    }

    interviewsData = (data && data.length) ? data : legacyInterviewsDefault.slice();
})();

function sortPublishedInterviews(list) {
    return (list || []).filter(function(iv) {
        return iv.published !== false && iv.published !== 'false';
    }).sort(function(a, b) {
        return (a.order || 999) - (b.order || 999);
    });
}

window.WhiteBoxInterviews = window.WhiteBoxInterviews || {};
window.WhiteBoxInterviews.lastSource = null;
window.WhiteBoxInterviews.lastError = null;
window.WhiteBoxInterviews.LEGACY_INTERVIEWS = legacyInterviewsDefault;

window.WhiteBoxInterviews.loadPublished = function() {
    var sb = window.getSupabaseClient();
    if (!sb) {
        window.WhiteBoxInterviews.lastSource = 'local';
        window.WhiteBoxInterviews.lastError = 'Supabase client no disponible';
        return Promise.resolve(sortPublishedInterviews(interviewsData));
    }

    return sb.from('interviews').select('*').eq('published', true).order('order', { ascending: true }).then(function(response) {
        var items = response.data || [];
        window.WhiteBoxInterviews.lastError = null;

        if (items.length > 0) {
            items = items.map(function(item) { return { id: item.id || item._id, ...item }; });
            window.WhiteBoxInterviews.lastSource = 'supabase';
            return items.sort(function(a, b) { return (a.order || 999) - (b.order || 999); });
        }

        window.WhiteBoxInterviews.lastSource = 'fallback';
        window.WhiteBoxInterviews.lastError = null;
        return sortPublishedInterviews(interviewsData);
    }).catch(function(err) {
        console.error('[WhiteBoxInterviews] Error consultando Supabase:', err);
        window.WhiteBoxInterviews.lastSource = 'fallback';
        window.WhiteBoxInterviews.lastError = err && err.message ? err.message : 'Error de Supabase';
        return sortPublishedInterviews(interviewsData);
    });
};