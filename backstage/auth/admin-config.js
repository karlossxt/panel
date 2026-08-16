/* ============================================
   PANEL TEMPLATE — Configuración administrativa
   Lee los UIDs autorizados desde js/panel.config.js
   ============================================ */

(function() {
    window.Backstage = window.Backstage || {};

    var cfg = window.PanelConfig;
    var uids = (cfg && cfg.adminUids && cfg.adminUids.length)
        ? cfg.adminUids
        : ['00000000-0000-0000-0000-000000000000'];

    window.Backstage.ADMIN_UIDS = uids.slice();
    window.Backstage.ADMIN_UID = uids[0];
})();