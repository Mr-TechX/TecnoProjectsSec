(function () {
        var mapElement = document.getElementById('academy-contact-map');
        if (!mapElement || !window.L) return;
        var center = [20.03472, -100.71981];
        var map = L.map(mapElement, { scrollWheelZoom: false, tap: true }).setView(center, 15);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> <span data-map-contributors>contributors</span>'
        }).addTo(map);
        TPSLanguage.bind(function () {
            const credit = mapElement.querySelector('[data-map-contributors]');
            if (credit) credit.textContent = TPSLanguage.translate('contributors');
        });
        L.circleMarker(center, { radius: 8, color: '#0B0D12', weight: 3, fillColor: '#00E5FF', fillOpacity: 1 }).addTo(map).bindPopup(function () {
            const content = document.createElement('span');
            content.dataset.mapLocation = '';
            content.textContent = TPSLanguage.translate('Acambaro, Guanajuato');
            return content;
        });
        const localizePopup = function () {
            const close = mapElement.querySelector('.leaflet-popup-close-button');
            const location = mapElement.querySelector('[data-map-location]');
            if (close) close.setAttribute('aria-label', TPSLanguage.translate('Close popup'));
            if (location) location.textContent = TPSLanguage.translate('Acambaro, Guanajuato');
        };
        map.on('popupopen', localizePopup);
        document.addEventListener('tps-language-change', localizePopup);
        var refreshMapSize = function () { requestAnimationFrame(function () { map.invalidateSize({ pan: false }); }); };
        window.addEventListener('load', refreshMapSize, { once: true });
        window.addEventListener('resize', refreshMapSize, { passive: true });
        if (window.ResizeObserver) new ResizeObserver(refreshMapSize).observe(mapElement);
        refreshMapSize();
    }());
