/* ============================================
   BACKSTAGE STUDIO — Soundscape Model
   Modelo de datos para canciones/recomendaciones Spotify.
   ============================================ */

(function() {
    window.Backstage = window.Backstage || {};

    function Soundscape(data) {
        var raw = data || {};
        this.id = raw.id || '';
        this.title = raw.title || '';
        this.artist = raw.artist || '';
        this.cover = raw.cover || '';
        this.spotifyUrl = raw.spotifyUrl || '';
        this.youtubeUrl = raw.youtubeUrl || '';
        this.description = raw.description || '';
        this.category = raw.category || '';
        this.playlist = raw.playlist || '';
        this.duration = parseInt(raw.duration, 10) || 180;
        this.published = raw.published === true;
        this.featured = raw.featured === true || raw.featured === 'true';
        this.order = parseInt(raw.order, 10) || 1;
        this.createdAt = raw.createdAt || Date.now();
        this.updatedAt = raw.updatedAt || Date.now();
    }

    Soundscape.prototype.toJSON = function() {
        return {
            id: this.id,
            title: this.title,
            artist: this.artist,
            cover: this.cover,
            spotifyUrl: this.spotifyUrl,
            youtubeUrl: this.youtubeUrl,
            description: this.description,
            category: this.category,
            playlist: this.playlist,
            duration: this.duration,
            published: this.published,
            featured: this.featured,
            order: this.order,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    };

    Soundscape.prototype.isPublished = function() {
        return this.published === true;
    };

    Soundscape.prototype.isFeatured = function() {
        return this.featured === true;
    };

    Soundscape.prototype.formatUpdatedAt = function() {
        try {
            var d = new Date(this.updatedAt);
            var day = d.getDate();
            var months = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
            return day + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
        } catch (e) {
            return '-';
        }
    };

    Soundscape.prototype.formatDuration = function() {
        var m = Math.floor(this.duration / 60);
        var s = Math.floor(this.duration % 60);
        return m + ':' + (s < 10 ? '0' : '') + s;
    };

    Soundscape.create = function(raw) {
        return new Soundscape(raw);
    };

    window.Backstage.Soundscape = Soundscape;
})();
