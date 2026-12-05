(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const deviceTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const deviceTimer = $('#localTimer');
  const placeTimer = $('#placeTimer');
  const currentYearPill = $('#currentYearPill');
  let globe = null;
  let selectedPlace = null;
  let userPlace = null;
  let selectedMarker = null;
  let userMarker = null;
  let toastTimer = null;
  let lastReverseLookup = 0;
  let geoPromptDismissed = false;
  const reverseCache = new Map();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pad(value, size = 2) { return String(value).padStart(size, '0'); }

  function getZonedParts(date, timeZone) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(date);
    const out = {};
    for (const part of parts) if (part.type !== 'literal') out[part.type] = Number(part.value);
    return out;
  }

  // Convert a wall-clock time in an IANA zone into a UTC Date using Intl's time-zone data.
  function zonedWallTimeToUtc(parts, timeZone) {
    const wanted = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour || 0, parts.minute || 0, parts.second || 0);
    let guess = wanted;
    for (let i = 0; i < 5; i++) {
      const got = getZonedParts(new Date(guess), timeZone);
      const represented = Date.UTC(got.year, got.month - 1, got.day, got.hour, got.minute, got.second);
      const delta = wanted - represented;
      if (delta === 0) break;
      guess += delta;
    }
    return new Date(guess);
  }

  function getNextNewYear(timeZone, now = new Date()) {
    const localNow = getZonedParts(now, timeZone);
    return zonedWallTimeToUtc({ year: localNow.year + 1, month: 1, day: 1, hour: 0, minute: 0, second: 0 }, timeZone);
  }

  function renderCountdown(container, target) {
    if (!container) return;
    const remaining = Math.max(0, target.getTime() - Date.now());
    const totalSeconds = Math.floor(remaining / 1000);
    const values = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };
    for (const [unit, value] of Object.entries(values)) {
      const node = container.querySelector(`[data-unit="${unit}"]`);
      if (node) node.textContent = unit === 'days' ? String(value).padStart(3, '0') : pad(value);
    }
  }

  function updateDeviceCountdown() {
    const now = new Date();
    const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
    renderCountdown(deviceTimer, target);
    const year = target.getFullYear();
    currentYearPill.textContent = year;
    $('#deviceZone').textContent = deviceTimeZone.replaceAll('_', ' ');
    $('#localTargetText').textContent = `До 00:00 1 января ${year} года по времени устройства`;
  }

  function updatePlaceCountdown() {
    if (!selectedPlace) return;
    const now = new Date();
    const target = getNextNewYear(selectedPlace.timeZone, now);
    renderCountdown(placeTimer, target);
    $('#placeLocalTime').textContent = new Intl.DateTimeFormat('ru-RU', {
      timeZone: selectedPlace.timeZone,
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
    }).format(now);
    const localYear = getZonedParts(now, selectedPlace.timeZone).year + 1;
    $('#placeTarget').textContent = `Местная полночь · 1 января ${localYear} · ${selectedPlace.timeZone}`;
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3300);
  }

  function normalizeLongitude(lng) {
    let value = ((lng + 180) % 360 + 360) % 360 - 180;
    if (value === -180 && lng > 0) value = 180;
    return value;
  }

  function coordinateLabel(lat, lng) {
    const ns = lat >= 0 ? 'N' : 'S';
    const ew = lng >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(4)}° ${ns}, ${Math.abs(lng).toFixed(4)}° ${ew}`;
  }

  function timezoneForCoordinates(lat, lng) {
    if (typeof window.tzlookup !== 'function') {
      throw new Error('Не загрузилась база часовых поясов. Проверь подключение к CDN и обнови страницу.');
    }
    return window.tzlookup(lat, lng);
  }

  async function reverseGeocode(lat, lng) {
    const key = `${lat.toFixed(3)},${lng.toFixed(3)}`;
    if (reverseCache.has(key)) return reverseCache.get(key);
    const delay = Math.max(0, 1150 - (Date.now() - lastReverseLookup));
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    lastReverseLookup = Date.now();
    const url = new URL('https://nominatim.openstreetmap.org/reverse');
    url.search = new URLSearchParams({ lat: String(lat), lon: String(lng), format: 'jsonv2', zoom: '10', 'accept-language': 'ru' }).toString();
    const response = await fetch(url.toString(), { headers: { 'Accept': 'application/json' } });
    if (!response.ok) throw new Error(`Геопоиск ответил кодом ${response.status}`);
    const data = await response.json();
    const address = data.address || {};
    const locality = address.city || address.town || address.village || address.municipality || address.hamlet || address.suburb || address.county || address.state || '';
    const country = address.country || '';
    const result = {
      name: locality || data.name || 'Точка на Земле',
      country: country || (data.display_name ? data.display_name.split(',').slice(-1)[0].trim() : 'Место не определено'),
      display: data.display_name || ''
    };
    reverseCache.set(key, result);
    if (reverseCache.size > 80) reverseCache.delete(reverseCache.keys().next().value);
    return result;
  }

  function updateGlobeMarkers() {
    if (!globe) return;
    const markers = [];
    if (userMarker) markers.push({ ...userMarker, role: 'user' });
    if (selectedMarker) markers.push({ ...selectedMarker, role: 'selected' });
    globe.pointsData(markers)
      .pointLat('lat')
      .pointLng('lng')
      .pointColor(point => point.role === 'user' ? '#68e4ed' : '#b5a5ff')
      .pointRadius(point => point.role === 'user' ? 0.42 : 0.6)
      .pointAltitude(point => point.role === 'user' ? 0.035 : 0.055)
      .pointResolution(16);
  }

  async function selectLocation(lat, lng, source = 'globe', labelHint = '') {
    lat = Math.max(-90, Math.min(90, Number(lat)));
    lng = normalizeLongitude(Number(lng));
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      showToast('Не удалось прочитать координаты этой точки.');
      return;
    }

    let timeZone;
    try {
      timeZone = timezoneForCoordinates(lat, lng);
    } catch (error) {
      showToast(error.message || 'Не удалось определить часовой пояс.');
      return;
    }

    selectedPlace = { lat, lng, timeZone, source, name: labelHint || 'Определяем место…', country: '' };
    selectedMarker = { lat, lng };
    updateGlobeMarkers();
    $('#placeEmpty').hidden = true;
    $('#placeDetails').hidden = false;
    $('#clearPlace').hidden = false;
    $('#placeName').textContent = labelHint || 'Определяем ближайшее место…';
    $('#placeCountry').textContent = source === 'geolocation' ? 'ВАША ГЕОПОЗИЦИЯ' : source === 'random' ? 'СЛУЧАЙНАЯ ТОЧКА' : 'ТОЧКА НА ГЛОБУСЕ';
    $('#placeCoords').textContent = coordinateLabel(lat, lng);
    $('#placeTimezone').textContent = timeZone;
    $('#placeLoading').hidden = false;
    updatePlaceCountdown();
    if (globe) globe.pointOfView({ lat, lng, altitude: 1.45 }, reduceMotion ? 0 : 950);

    try {
      const place = await reverseGeocode(lat, lng);
      // Do not let a slow earlier lookup overwrite a more recent selection.
      if (!selectedPlace || selectedPlace.lat !== lat || selectedPlace.lng !== lng) return;
      selectedPlace.name = place.name;
      selectedPlace.country = place.country;
      $('#placeName').textContent = place.name;
      $('#placeCountry').textContent = place.country || (source === 'random' ? 'СЛУЧАЙНАЯ ТОЧКА' : 'МЕСТО НА ЗЕМЛЕ');
    } catch (error) {
      if (selectedPlace && selectedPlace.lat === lat && selectedPlace.lng === lng) {
        $('#placeName').textContent = labelHint || 'Точка на Земле';
        $('#placeCountry').textContent = 'НЕТ ДАННЫХ О НАСЕЛЁННОМ ПУНКТЕ';
        showToast('Часовой пояс определён. Название ближайшего места сейчас недоступно.');
      }
    } finally {
      if (selectedPlace && selectedPlace.lat === lat && selectedPlace.lng === lng) $('#placeLoading').hidden = true;
    }
  }

  function chooseRandomPoint() {
    // Uniform random sampling over the sphere (not a biased random latitude).
    const longitude = Math.random() * 360 - 180;
    const latitude = Math.asin(Math.random() * 2 - 1) * 180 / Math.PI;
    $('#globeStatus').textContent = 'СЛУЧАЙНАЯ КООРДИНАТА ВЫБРАНА';
    selectLocation(latitude, longitude, 'random', 'Ищем ближайшее место…');
  }

  function requestGeolocation() {
    const errorNode = $('#geoError');
    errorNode.hidden = true;
    if (!('geolocation' in navigator)) {
      errorNode.textContent = 'Этот браузер не поддерживает геолокацию. Можно закрыть окно и выбрать точку вручную.';
      errorNode.hidden = false;
      return;
    }
    $('#allowGeo').disabled = true;
    $('#allowGeo').textContent = 'Определяем координаты…';
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      userPlace = { lat: latitude, lng: longitude };
      userMarker = { lat: latitude, lng: longitude };
      updateGlobeMarkers();
      $('#geoModal').hidden = true;
      $('#allowGeo').disabled = false;
      $('#allowGeo').innerHTML = 'Разрешить геопозицию <span>→</span>';
      $('#globeStatus').textContent = 'ВАША ТОЧКА ОТМЕЧЕНА НА ГЛОБУСЕ';
      selectLocation(latitude, longitude, 'geolocation', 'Ваше местоположение');
      showToast('Геопозиция определена. Ваша точка отмечена на глобусе.');
    }, error => {
      $('#allowGeo').disabled = false;
      $('#allowGeo').innerHTML = 'Повторить запрос <span>→</span>';
      errorNode.textContent = error.code === 1
        ? 'Доступ к геопозиции отклонён. Это необязательно — можно выбрать любое место на глобусе.'
        : 'Не получилось определить местоположение. Проверь разрешения браузера или выбери точку вручную.';
      errorNode.hidden = false;
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  }

  function closeGeoModal() { $('#geoModal').hidden = true; }

  function initializeGlobe() {
    const host = $('#globeViz');
    if (typeof window.Globe !== 'function') {
      $('#globeFallback').hidden = false;
      $('#globeStatus').textContent = '3D-ГЛОБУС НЕ ЗАГРУЗИЛСЯ';
      return;
    }
    try {
      globe = new Globe(host, {
        animateIn: !reduceMotion,
        waitForGlobeReady: true,
        rendererConfig: { antialias: true, alpha: true, powerPreference: 'high-performance' }
      })
        .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
        .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
        .showAtmosphere(true)
        .atmosphereColor('#8875fa')
        .atmosphereAltitude(0.17)
        .showGraticules(true)
        .onGlobeClick(({ lat, lng }) => {
          $('#globeStatus').textContent = 'КООРДИНАТА ВЫБРАНА';
          selectLocation(lat, lng, 'globe');
        })
        .onGlobeReady(() => {
          $('#globeStatus').textContent = 'ЗЕМЛЯ В ПРЯМОМ ЭФИРЕ';
          globe.pointOfView({ lat: 18, lng: 8, altitude: 2.15 }, 0);
        });

      const controls = globe.controls();
      if (controls) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.28;
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.minDistance = 115;
        controls.maxDistance = 470;
      }
      const resizeObserver = new ResizeObserver(() => {
        const rect = host.getBoundingClientRect();
        if (globe && rect.width && rect.height) globe.width(rect.width).height(rect.height);
      });
      resizeObserver.observe(host);
      const rect = host.getBoundingClientRect();
      globe.width(rect.width).height(rect.height);
    } catch (error) {
      console.error('Globe initialization error:', error);
      $('#globeFallback').hidden = false;
      $('#globeStatus').textContent = 'ОШИБКА ЗАПУСКА ГЛОБУСА';
    }
  }

  function makeSnow() {
    if (reduceMotion) return;
    const layer = $('#snowLayer');
    const amount = window.innerWidth < 700 ? 26 : 48;
    const symbols = ['·', '❄', '✧', '•'];
    for (let i = 0; i < amount; i++) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';
      flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.fontSize = `${7 + Math.random() * 9}px`;
      flake.style.animationDuration = `${10 + Math.random() * 17}s`;
      flake.style.animationDelay = `${-Math.random() * 24}s`;
      flake.style.setProperty('--drift', `${Math.random() * 120 - 60}px`);
      layer.appendChild(flake);
    }
  }

  function setupLogoEasterEgg() {
    const link = $('#creatorLink');
    link.addEventListener('click', () => {
      $('#secretOverlay').hidden = false;
      $('#secretOverlay').querySelector('.secret-card').animate(
        [{ transform: 'scale(.94) rotate(-1deg)', opacity: .7 }, { transform: 'scale(1) rotate(0)', opacity: 1 }],
        { duration: reduceMotion ? 1 : 380, easing: 'cubic-bezier(.2,.8,.2,1)' }
      );
    });
    $('#creatorLogo').addEventListener('error', () => {
      $('#creatorLogo').style.display = 'none';
    });
    $('#closeSecret').addEventListener('click', () => { $('#secretOverlay').hidden = true; });
    $('#secretOverlay').addEventListener('click', event => {
      if (event.target === $('#secretOverlay')) $('#secretOverlay').hidden = true;
    });
  }

  function setupEvents() {
    $('#randomButton').addEventListener('click', chooseRandomPoint);
    $('#locateButton').addEventListener('click', () => { $('#geoModal').hidden = false; });
    $('#allowGeo').addEventListener('click', requestGeolocation);
    $('#skipGeo').addEventListener('click', closeGeoModal);
    $('#closeGeo').addEventListener('click', closeGeoModal);
    $$('[data-close-geo]').forEach(node => node.addEventListener('click', closeGeoModal));
    $('#zoomIn').addEventListener('click', () => {
      if (globe) {
        const pov = globe.pointOfView();
        globe.pointOfView({ ...pov, altitude: Math.max(.65, pov.altitude * .74) }, 450);
      }
    });
    $('#zoomOut').addEventListener('click', () => {
      if (globe) {
        const pov = globe.pointOfView();
        globe.pointOfView({ ...pov, altitude: Math.min(4.5, pov.altitude * 1.34) }, 450);
      }
    });
    $('#resetGlobe').addEventListener('click', () => {
      if (globe) globe.pointOfView({ lat: 18, lng: 8, altitude: 2.15 }, 650);
    });
    $('#clearPlace').addEventListener('click', () => {
      selectedPlace = null;
      selectedMarker = null;
      updateGlobeMarkers();
      $('#placeDetails').hidden = true;
      $('#placeEmpty').hidden = false;
      $('#clearPlace').hidden = true;
      $('#globeStatus').textContent = 'ЗЕМЛЯ В ПРЯМОМ ЭФИРЕ';
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeGeoModal();
        $('#secretOverlay').hidden = true;
      }
    });
  }

  function boot() {
    makeSnow();
    setupEvents();
    setupLogoEasterEgg();
    updateDeviceCountdown();
    setInterval(() => {
      updateDeviceCountdown();
      updatePlaceCountdown();
    }, 1000);
    initializeGlobe();
    // Invite, but never block the experience if the visitor declines.
    setTimeout(() => {
      if (!userPlace && !geoPromptDismissed) $('#geoModal').hidden = false;
    }, 1400);
    $('#skipGeo').addEventListener('click', () => { geoPromptDismissed = true; });
    $('#closeGeo').addEventListener('click', () => { geoPromptDismissed = true; });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
