const network = [
  { id: 'R1', mode: 'Rodalies', name: 'Molins de Rei — Maçanet', status: 'ok', delay: 2, crowd: 42, platform: '4', next: '08:12', accessible: true },
  { id: 'R2 Nord', mode: 'Rodalies', name: 'Aeroport — Maçanet', status: 'late', delay: 9, crowd: 73, platform: '2', next: '08:16', accessible: true },
  { id: 'R3', mode: 'Rodalies', name: 'L’Hospitalet — Puigcerdà', status: 'incident', delay: 18, crowd: 58, platform: '7', next: '08:25', accessible: false },
  { id: 'R4', mode: 'Rodalies', name: 'Sant Vicenç — Manresa', status: 'ok', delay: 0, crowd: 35, platform: '1', next: '08:09', accessible: true },
  { id: 'L1', mode: 'Metro', name: 'Hospital de Bellvitge — Fondo', status: 'ok', delay: 1, crowd: 61, platform: 'A', next: '03 min', accessible: true },
  { id: 'S1', mode: 'FGC', name: 'Barcelona — Terrassa', status: 'ok', delay: 0, crowd: 48, platform: '3', next: '08:14', accessible: true },
  { id: 'T4', mode: 'TRAM', name: 'Ciutadella — Estació de Sant Adrià', status: 'late', delay: 5, crowd: 54, platform: 'B', next: '06 min', accessible: true },
];
const routes = [
  { from: 'Sants', to: 'Plaça Catalunya', line: 'R1', time: '7 min', interchange: 'Directo', walk: '2 min', score: 98, co2: '0,1 kg', accessible: true },
  { from: 'Sants', to: 'Arc de Triomf', line: 'R2 Nord', time: '12 min', interchange: 'Directo', walk: '4 min', score: 89, co2: '0,2 kg', accessible: true },
  { from: 'Sants', to: 'Terrassa', line: 'R4 + S1', time: '39 min', interchange: '1 transbordo protegido', walk: '3 min', score: 92, co2: '0,7 kg', accessible: true },
  { from: 'Sants', to: 'Vic', line: 'R3', time: '71 min', interchange: 'Alternativa bus en Ripoll', walk: '5 min', score: 64, co2: '1,2 kg', accessible: false },
];
const alerts = [
  { level: 'Crítica', text: 'R3 con limitación entre Vic y Ripoll: la app propone bus alternativo y margen de 20 minutos.' },
  { level: 'Media', text: 'R2 Nord con alta ocupación por evento: sube por cabecera para vagones menos llenos.' },
  { level: 'Accesible', text: 'Ascensor fuera de servicio en Badalona: ruta sin escaleras disponible vía Pompeu Fabra.' },
];
const statusCopy = { incident: 'Incidencia', late: 'Demora', ok: 'Fluido' };
const root = document.querySelector('#root');
function routeCards(origin = 'Sants', destination = 'Plaça Catalunya', onlyAccessible = false) {
  const filtered = routes.filter((route) => {
    const matches = route.from.toLowerCase().includes(origin.toLowerCase()) || route.to.toLowerCase().includes(destination.toLowerCase());
    return matches && (!onlyAccessible || route.accessible);
  });
  return (filtered.length ? filtered : routes.filter((route) => !onlyAccessible || route.accessible)).slice(0, 3).map((route) => `
    <article class="route-card" tabindex="0">
      <div><span class="line-pill">${route.line}</span><h3>${route.from} → ${route.to}</h3><p>${route.interchange} · caminar ${route.walk}</p></div>
      <dl><div><dt>Tiempo</dt><dd>${route.time}</dd></div><div><dt>Fiabilidad</dt><dd>${route.score}%</dd></div><div><dt>CO₂</dt><dd>${route.co2}</dd></div></dl>
      <span class="access-badge ${route.accessible ? 'yes' : 'no'}">${route.accessible ? 'Accesible' : 'Revisar accesibilidad'}</span>
    </article>`).join('');
}
function lineRows(mode = 'Todos') {
  return network.filter((line) => mode === 'Todos' || line.mode === mode).map((line) => `
    <article class="line-row ${line.status}">
      <div><strong>${line.id}</strong><span>${line.mode} · ${line.name}</span></div>
      <span>${statusCopy[line.status]}</span><span>+${line.delay} min</span><span>Andén ${line.platform}</span>
      <progress value="${line.crowd}" max="100" aria-label="Ocupación ${line.crowd}%"></progress>
      <span>${line.accessible ? '♿ Sí' : '♿ Aviso'}</span><em>${line.next}</em>
    </article>`).join('');
}
function render() {
  root.innerHTML = `
    <main id="contenido" class="app-shell">
      <section class="hero"><nav class="topbar" aria-label="Navegación principal"><strong class="brand">🚆 Rodalies Nova</strong><div class="actions"><button id="contrast" class="ghost" type="button">Alto contraste</button><button id="textSize" class="ghost" type="button">Texto grande</button></div></nav>
        <div class="hero-grid"><div><p class="eyebrow">Más completa que una app de horarios</p><h1>Todo el transporte ferroviario catalán, accesible y explicado.</h1><p class="lede">Rodalies, Metro, FGC y TRAM en una experiencia única: estado en vivo, mapa de red, rutas sin barreras, avisos entendibles, comunidad verificada y modo offline.</p>
          <form class="search-card" role="search" aria-label="Buscar ruta"><label>Origen<input id="origin" value="Sants" autocomplete="off" /></label><label>Destino<input id="destination" value="Plaça Catalunya" autocomplete="off" /></label><label class="check"><input id="accessibleOnly" type="checkbox" /> Solo rutas accesibles</label><button type="submit">Buscar mejor ruta</button></form></div>
          <aside class="phone" aria-label="Resultados de rutas"><div class="phone-header"><span>Recomendación ahora</span><strong>08:04</strong></div><div id="routes">${routeCards()}</div></aside></div></section>
      <section class="features" aria-label="Novedades principales">
        ${feature('🗺️', 'Mapa vivo multimodal', 'Ver Rodalies, Metro, FGC y TRAM con filtros por operador, incidencias y accesibilidad.')}
        ${feature('♿', 'Accesibilidad primero', 'Ascensores, escaleras, ancho de transbordo, avisos sonoros, lectura fácil y rutas sin barreras.')}
        ${feature('🤖', 'Predicción transparente', 'Explica por qué recomienda salir antes: histórico, ocupación, meteorología e incidencias.')}
        ${feature('📴', 'Offline y privacidad', 'Guarda favoritos sin cuenta obligatoria y conserva mapas críticos sin cobertura.')}
      </section>
      <section class="workspace"><section class="panel map-panel"><div class="section-title">🗺️ Mapa esquemático accesible</div><div class="map" role="img" aria-label="Mapa esquemático con conexiones entre Sants, Catalunya, Arc de Triomf, Terrassa y Vic"><span>Sants</span><span>Catalunya</span><span>Arc</span><span>Terrassa</span><span>Vic</span><i></i><b></b></div><p class="hint">Capas: incidencias, ascensores, ocupación, bicis, parkings y alternativas bus.</p></section>
        <section class="panel"><div class="section-title">⚠️ Alertas accionables</div>${alerts.map((alert) => `<article class="alert"><strong>${alert.level}</strong><p>${alert.text}</p></article>`).join('')}</section></section>
      <section class="panel network-panel"><div class="section-title">🚦 Estado de líneas y operadores</div><div class="filters" role="group" aria-label="Filtrar operador">${['Todos', 'Rodalies', 'Metro', 'FGC', 'TRAM'].map((mode) => `<button class="filter" type="button">${mode}</button>`).join('')}</div><div id="lines" class="line-list">${lineRows()}</div></section>
      <section class="community"><div><strong>⭐ Comunidad verificada</strong><p>Reportes con reputación, fotos opcionales, moderación y trazabilidad para evitar falsos avisos.</p></div><div><strong>🔐 Sin bloqueo por cuenta</strong><p>Favoritos locales por defecto; la cuenta solo sirve para sincronizar si quieres.</p></div><div><strong>🌍 Lenguas y lectura fácil</strong><p>Castellano, catalán, inglés, pictogramas, etiquetas ARIA y navegación completa con teclado.</p></div></section>
    </main>`;
  bindEvents();
}
function feature(emoji, title, text) { return `<article class="feature"><div aria-hidden="true">${emoji}</div><h2>${title}</h2><p>${text}</p></article>`; }
function bindEvents() {
  document.querySelector('.search-card').addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#routes').innerHTML = routeCards(document.querySelector('#origin').value, document.querySelector('#destination').value, document.querySelector('#accessibleOnly').checked);
  });
  document.querySelector('#contrast').addEventListener('click', () => document.body.classList.toggle('high-contrast'));
  document.querySelector('#textSize').addEventListener('click', () => document.body.classList.toggle('large-text'));
  document.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => { document.querySelector('#lines').innerHTML = lineRows(button.textContent); }));
}
render();
