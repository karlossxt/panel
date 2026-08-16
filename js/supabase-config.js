/* ============================================
   PANEL TEMPLATE — Supabase Config
   Lee las credenciales desde js/panel.config.js.
   ============================================ */

(function() {
    var cfg = window.PanelConfig && window.PanelConfig.supabase;

    window.WhiteBoxSupabase = {
        client: null,
        initialized: false
    };

    function init() {
        if (window.WhiteBoxSupabase.initialized) return;

        var SUPABASE_URL = (cfg && cfg.url) || 'https://TU-PROYECTO.supabase.co';
        var SUPABASE_ANON_KEY = (cfg && cfg.anonKey) || 'TU-ANON-KEY';

        if (!window.supabase) {
            var script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
            script.onload = function() {
                window.WhiteBoxSupabase.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
                window.WhiteBoxSupabase.initialized = true;
            };
            document.head.appendChild(script);
        } else {
            window.WhiteBoxSupabase.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
            window.WhiteBoxSupabase.initialized = true;
        }
    }

    window.getSupabaseClient = function() {
        init();
        return window.WhiteBoxSupabase.client;
    };
})();