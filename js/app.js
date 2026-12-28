/* Hockey Plus — App lógica unificada
   Soporta: index (resultados), division (detalle), noticia (detalle),
   buscador, calendario, contacto y sobre. Todo funciona localmente. */

const PROVINCIAS = {
  'buenos-aires': {
    2026: 'data/buenos-aires.json',
    2025: 'data/buenos-aires-2025.json',
    2024: 'data/buenos-aires-2024.json',
  },
  'cordoba': {
    2026: 'data/cordoba.json',
  },
  'santa-fe': {
    2026: 'data/santa-fe.json',
  },
  'mendoza': {
    2026: 'data/mendoza.json',
  },
};

const PATH = window.location.pathname;
const IS_INDEX = PATH.endsWith('index.html') || PATH.endsWith('/') || PATH === '';
const IS_DIVISION = PATH.includes('division.html');
const IS_NOTICIA_LISTA = PATH.includes('noticias.html');
const IS_NOTICIA_DETALLE = PATH.includes('noticia.html') && !PATH.includes('noticias.html');
const IS_BUSCADOR = PATH.includes('buscador.html');
const IS_CALENDARIO = PATH.includes('calendario.html');
const IS_CONTACTO = PATH.includes('contacto.html');
const IS_CLUBES = PATH.includes('clubes.html');
const IS_GALERIA = PATH.includes('galeria.html');
const IS_SUMAte = PATH.includes('sumate.html');
const IS_GOLEO = PATH.includes('goleo.html');
const IS_CLUB_DETALLE = PATH.includes('club.html');

const state = {
  data: null,
  clubes: null,
  provincia: 'buenos-aires',
  activeDivisionId: null,
  noticiaId: null,
  searchQuery: '',
  clubFilter: '',
  galeriaFiltro: 'todos',
  goleoProvincia: 'buenos-aires',
  goleoDivisionId: null,
  temporada: 2026,
};

const els = {};

function initSelectors() {
  els.themeToggle = document.getElementById('theme-toggle');
  els.themeIcon = document.getElementById('theme-icon');
  els.provinceSelect = document.getElementById('province-select');
  els.seasonSelect = document.getElementById('season-select');
  els.loader = document.getElementById('loader');
  els.error = document.getElementById('error');

  if (IS_INDEX || IS_DIVISION || IS_BUSCADOR || IS_CALENDARIO) {
    els.tabsContainer = document.getElementById('division-tabs');
    els.competitionTitle = document.getElementById('competition-title');
    els.competitionSub = document.getElementById('competition-sub');
    els.roundPill = document.getElementById('round-pill');
    els.resultsList = document.getElementById('results-list');
    els.standingsList = document.getElementById('standings-list');
    els.upcomingList = document.getElementById('upcoming-list');
    els.independenciaText = document.getElementById('independencia-text');
  }

  if (IS_NOTICIA_DETALLE) {
    els.noticiaContainer = document.getElementById('noticia-contenido');
  }
  if (IS_NOTICIA_LISTA) {
    els.noticiasContainer = document.getElementById('noticias-container');
  }

  if (IS_BUSCADOR) {
    els.searchInput = document.getElementById('search-input');
    els.searchResults = document.getElementById('search-results');
    els.searchCount = document.getElementById('search-count');
  }

  if (IS_CALENDARIO) {
    els.calendarioContainer = document.getElementById('calendario-container');
  }

  if (IS_CLUBES) {
    els.clubesFilter = document.getElementById('clubes-filter');
    els.clubesCount = document.getElementById('clubes-count');
    els.clubesGrid = document.getElementById('clubes-grid');
  }

  if (IS_GALERIA) {
    els.galeriaGrid = document.getElementById('galeria-grid');
    els.modal = document.getElementById('modal-foto');
    els.modalCerrar = document.getElementById('modal-cerrar');
    els.modalImagen = document.getElementById('modal-imagen');
    els.modalTitulo = document.getElementById('modal-titulo');
    els.modalFecha = document.getElementById('modal-fecha');
  }

  if (IS_SUMAte) {
    els.sumateForm = document.getElementById('sumate-form');
    els.sumateClubSelect = document.getElementById('club');
    els.mensajeEnvio = document.getElementById('mensaje-envio');
  }

  if (IS_GOLEO) {
    els.provinceSelect = document.getElementById('province-select');
    els.divisionSelect = document.getElementById('division-select');
    els.goleoLoader = document.getElementById('goleo-loader');
    els.goleoError = document.getElementById('goleo-error');
    els.goleoContent = document.getElementById('goleo-content');
    els.goleoTableBody = document.getElementById('goleo-table-body');
    els.goleoDivisionTitle = document.getElementById('goleo-division-title');
    els.goleoDivisionSub = document.getElementById('goleo-division-sub');
  }

  if (IS_CLUB_DETALLE) {
    els.clubHeader = document.getElementById('club-header');
    els.clubMatches = document.getElementById('club-matches');
  }

  els.btnExportPartidos = document.getElementById('btn-export-partidos');
  els.btnExportPosiciones = document.getElementById('btn-export-posiciones');
  els.btnExportJSON = document.getElementById('btn-export-json');
  els.btnExportGoleo = document.getElementById('btn-export-goleo');
  els.btnExportClubes = document.getElementById('btn-export-clubes');
}

// ---------- Init ----------
async function init() {
  initSelectors();

  // Tema
  if (els.themeToggle) els.themeToggle.addEventListener('click', toggleTheme);
  loadTheme();

  // Temporada desde URL
  const urlParamsInit = new URLSearchParams(window.location.search);
  const temporadaParam = urlParamsInit.get('temporada');
  if (temporadaParam) {
    const temporadaNum = parseInt(temporadaParam, 10);
    if (!isNaN(temporadaNum)) {
      state.temporada = temporadaNum;
      if (els.seasonSelect) els.seasonSelect.value = String(temporadaNum);
    }
  }

  // Selector de provincia
  if (els.provinceSelect) {
    const urlParams = new URLSearchParams(window.location.search);
    const provinciaParam = urlParams.get('provincia');
    if (provinciaParam && PROVINCIAS[provinciaParam]) {
      state.provincia = provinciaParam;
      els.provinceSelect.value = provinciaParam;
    }
    els.provinceSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      const base = PATH.split('/').pop() || 'index.html';
      const temporada = state.temporada;
      // Verificar si la temporada existe para la nueva provincia
      const temporadaValida = PROVINCIAS[val] && PROVINCIAS[val][temporada];
      const temporadaUrl = temporadaValida ? `&temporada=${temporada}` : '';
      window.location.href = `${base}?provincia=${val}${temporadaUrl}`;
    });
  }

  // Selector de temporada
  if (els.seasonSelect) {
    els.seasonSelect.addEventListener('change', (e) => {
      const temporada = parseInt(e.target.value, 10);
      const base = PATH.split('/').pop() || 'index.html';
      const provincia = state.provincia;
      // Verificar si la temporada existe para la provincia actual
      const temporadaValida = PROVINCIAS[provincia] && PROVINCIAS[provincia][temporada];
      if (!temporadaValida) return;
      const urlParams = new URLSearchParams(window.location.search);
      urlParams.set('temporada', String(temporada));
      window.location.href = `${base}?${urlParams.toString()}`;
    });
  }

  try {
    if (IS_INDEX) {
      await cargarProvincia(state.provincia, state.temporada);
      renderTabs();
      const primera = state.data.divisiones[0];
      setDivision(primera.id);
      if (els.loader) els.loader.hidden = true;
    } else if (IS_DIVISION) {
      await cargarProvincia(state.provincia, state.temporada);
      const urlParams = new URLSearchParams(window.location.search);
      const divisionId = urlParams.get('division');
      if (!divisionId || !state.data.divisiones.find(d => d.id === divisionId)) {
        throw new Error('División no encontrada');
      }
      setDivision(divisionId, true);
      if (els.loader) els.loader.hidden = true;
    } else if (IS_NOTICIA_LISTA) {
      await cargarNoticias();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_NOTICIA_DETALLE) {
      await cargarNoticia();
      renderNoticia();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_BUSCADOR) {
      await cargarProvincia(state.provincia, state.temporada);
      initBuscador();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_CALENDARIO) {
      await cargarProvincia(state.provincia, state.temporada);
      renderCalendario();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_CONTACTO) {
      initContacto();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_CLUBES) {
      await cargarClubes();
      renderClubes();
      if (els.clubesFilter) {
        els.clubesFilter.addEventListener('input', (e) => {
          state.clubFilter = e.target.value;
          renderClubes();
        });
      }
      if (els.loader) els.loader.hidden = true;
    } else if (IS_GALERIA) {
      renderGaleria();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_SUMAte) {
      await cargarClubes();
      initSumate();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_CLUB_DETALLE) {
      await cargarClubes();
      await cargarProvincia(state.provincia, state.temporada);
      renderClub();
      if (els.loader) els.loader.hidden = true;
    } else if (IS_GOLEO) {
      await cargarProvincia(state.goleoProvincia);
      await cargarDivisionesGoleo(state.goleoProvincia);
      const urlParams = new URLSearchParams(window.location.search);
      const divisionParam = urlParams.get('division');
      if (divisionParam) {
        state.goleoDivisionId = divisionParam;
        if (els.divisionSelect) els.divisionSelect.value = divisionParam;
      }
      if (els.divisionSelect) {
        els.divisionSelect.addEventListener('change', (e) => {
          state.goleoDivisionId = e.target.value;
          const base = PATH.split('/').pop() || 'goleo.html';
          const params = new URLSearchParams(window.location.search);
          if (state.goleoDivisionId) {
            params.set('division', state.goleoDivisionId);
          } else {
            params.delete('division');
          }
          window.location.href = `${base}?${params.toString()}`;
          renderGoleadores();
        });
      }
      if (els.provinceSelect) {
        els.provinceSelect.addEventListener('change', async (e) => {
          state.goleoProvincia = e.target.value;
          state.goleoDivisionId = null;
          if (els.divisionSelect) els.divisionSelect.value = '';
          await cargarDivisionesGoleo(state.goleoProvincia);
          renderGoleadores();
        });
      }
      renderGoleadores();
      if (els.loader) els.loader.hidden = true;
    }

    // Exportación CSV/JSON
    if (els.btnExportPartidos) {
      els.btnExportPartidos.addEventListener('click', () => {
        const div = state.data.divisiones.find(d => d.id === state.activeDivisionId);
        if (div) exportPartidos(div, 'todos');
      });
    }
    if (els.btnExportPosiciones) {
      els.btnExportPosiciones.addEventListener('click', () => {
        const div = state.data.divisiones.find(d => d.id === state.activeDivisionId);
        if (div) exportPosiciones(div);
      });
    }
    if (els.btnExportJSON) {
      els.btnExportJSON.addEventListener('click', () => {
        const div = state.data.divisiones.find(d => d.id === state.activeDivisionId);
        if (div) {
          const payload = {
            provincia: state.provincia,
            temporada: state.temporada,
            division: div.nombre,
            partidos: div.partidos,
            proximosPartidos: div.proximosPartidos,
            posiciones: div.posiciones
          };
          downloadJSON(payload, `${state.provincia}-${div.id}-completo`.replace(/\s+/g, '-').toLowerCase());
        }
      });
    }
    if (els.btnExportGoleo) {
      els.btnExportGoleo.addEventListener('click', () => exportGoleo());
    }
    if (els.btnExportClubes) {
      els.btnExportClubes.addEventListener('click', () => exportClubes());
    }

    // Modal de galería: cerrar con botón o click fuera
    if (els.modalCerrar) els.modalCerrar.addEventListener('click', cerrarModal);
    if (els.modal) {
      els.modal.addEventListener('click', (e) => {
        if (e.target === els.modal) cerrarModal();
      });
    }
  } catch (err) {
    console.error(err);
    if (els.loader) els.loader.hidden = true;
    if (els.error) {
      els.error.hidden = false;
      els.error.textContent = `No se pudo cargar la página. Intentá de nuevo más tarde. (${err.message})`;
    }
  }
}

// ---------- Tema ----------
function loadTheme() {
  const saved = localStorage.getItem('hp-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved === 'dark' || (!saved && prefersDark);
  if (isDark) document.documentElement.setAttribute('data-theme', 'dark');
  if (els.themeIcon) els.themeIcon.textContent = isDark ? '☀️' : '🌙';
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('hp-theme', isDark ? 'light' : 'dark');
  if (els.themeIcon) els.themeIcon.textContent = isDark ? '☀️' : '🌙';
}

// ---------- Datos ----------
async function cargarProvincia(provinciaId, temporada = 2026) {
  const url = PROVINCIAS[provinciaId][temporada];
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`No se pudieron cargar los datos de ${provinciaId} (${temporada}) (${res.status})`);
  state.data = await res.json();
  state.temporada = temporada;
  document.title = `Hockey Plus — ${state.data.provincia} · ${temporada}`;
}

async function cargarNoticia() {
  const urlParams = new URLSearchParams(window.location.search);
  state.noticiaId = urlParams.get('id');
  if (!state.noticiaId) throw new Error('ID de noticia no especificado');

  const res = await fetch('data/noticias.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`No se pudieron cargar las noticias (${res.status})`);
  const data = await res.json();
  const noticia = data.noticias.find(n => String(n.id) === state.noticiaId);
  if (!noticia) throw new Error('Noticia no encontrada');
  state.noticia = noticia;
  document.title = `Hockey Plus — ${escapeHtml(noticia.titulo)}`;
}

async function cargarNoticias() {
  const res = await fetch('data/noticias.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`No se pudieron cargar las noticias (${res.status})`);
  const data = await res.json();
  renderNoticias(data);
}

function renderNoticias(data) {
  if (!els.noticiasContainer) return;
  els.noticiasContainer.hidden = false;
  els.noticiasContainer.innerHTML = '';

  data.noticias.forEach((n) => {
    const card = document.createElement('article');
    card.className = `noticia-card${n.destacada ? ' destacada' : ''}`;
    card.innerHTML = `
      <a href="noticia.html?id=${n.id}&provincia=${state.provincia || 'buenos-aires'}" style="text-decoration:none; color:inherit; display:block;">
        <div class="noticia-body">
          <span class="noticia-cat">${escapeHtml(n.categoria)}</span>
          <h3 class="noticia-titulo">${escapeHtml(n.titulo)}</h3>
          <p class="noticia-resumen">${escapeHtml(n.resumen)}</p>
          <span class="noticia-fecha">${formatFecha(n.fecha)}</span>
        </div>
      </a>
    `;
    els.noticiasContainer.appendChild(card);
  });
}

// ---------- Render index / division ----------
function renderTabs() {
  if (!els.tabsContainer) return;
  els.tabsContainer.innerHTML = '';
  state.data.divisiones.forEach((div) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn';
    btn.textContent = div.nombre;
    btn.dataset.id = div.id;
    if (!state.activeDivisionId) btn.classList.add('active');
    btn.addEventListener('click', () => setDivision(div.id));
    els.tabsContainer.appendChild(btn);
  });
}

function setDivision(id, fromUrl = false) {
  state.activeDivisionId = id;
  const div = state.data.divisiones.find((d) => d.id === id);
  if (!div) return;

  if (els.tabsContainer) {
    Array.from(els.tabsContainer.querySelectorAll('.tab-btn')).forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.id === id);
    });
  }

  if (els.competitionTitle) els.competitionTitle.textContent = div.nombre;
  if (els.competitionSub) els.competitionSub.textContent = div.subtitulo;
  if (els.roundPill) els.roundPill.textContent = div.fechaActual;
  if (els.independenciaText) els.independenciaText.textContent = state.data.notaIndependencia;

  renderResults(div);
  renderStandings(div);
  renderUpcoming(div);
}

function renderResults(div) {
  if (!els.resultsList) return;
  els.resultsList.innerHTML = '';
  const partidos = state.searchQuery ? filtrarPartidos(div.partidos) : div.partidos;
  if (partidos.length === 0) {
    els.resultsList.innerHTML = `<p style="padding:20px;text-align:center;color:var(--muted);">No se encontraron partidos.</p>`;
    return;
  }
  partidos.forEach((p) => {
    const article = document.createElement('article');
    article.className = 'match';
    article.role = 'listitem';
    article.innerHTML = `
      <span class="match-time">${p.fecha} · ${p.hora}</span>
      <span class="club">${escapeHtml(p.local)}</span>
      <span class="score">${p.golesLocal}–${p.golesVisitante}</span>
      <span class="club away">${escapeHtml(p.visitante)}</span>
      <span class="match-date">${p.fechaPartido}</span>
    `;
    els.resultsList.appendChild(article);
  });
}

function renderStandings(div) {
  if (!els.standingsList) return;
  els.standingsList.innerHTML = '';
  div.posiciones.forEach((t, i) => {
    const pos = i + 1;
    const dgClass = t.DG >= 0 ? 'dg pos' : 'dg neg';
    const row = document.createElement('div');
    row.className = `standings-row pos-${pos}`;
    row.innerHTML = `
      <span class="pos">${pos}</span>
      <span class="club">${escapeHtml(t.club)}</span>
      <span class="stat">${t.PJ}</span>
      <span class="stat">${t.PG}</span>
      <span class="stat">${t.PE}</span>
      <span class="stat">${t.PP}</span>
      <span class="stat gf">${t.GF}</span>
      <span class="stat gc">${t.GC}</span>
      <span class="${dgClass}">${t.DG >= 0 ? '+' : ''}${t.DG}</span>
      <span class="pts">${t.PTS}</span>
    `;
    els.standingsList.appendChild(row);
  });
}

function renderUpcoming(div) {
  if (!els.upcomingList) return;
  els.upcomingList.innerHTML = '';
  const proximos = state.searchQuery ? filtrarProximos(div.proximosPartidos) : div.proximosPartidos;
  if (proximos.length === 0) {
    els.upcomingList.innerHTML = `<p style="padding:20px;text-align:center;color:var(--muted);">No hay próximos partidos.</p>`;
    return;
  }
  proximos.forEach((p) => {
    const article = document.createElement('div');
    article.className = 'upcoming-match';
    article.innerHTML = `
      <span class="when">${p.fecha} · ${p.hora}</span>
      <span class="club">${escapeHtml(p.local)}</span>
      <span class="vs">vs</span>
      <span class="club">${escapeHtml(p.visitante)}</span>
      <span class="cancha">${escapeHtml(p.cancha)} · ${p.jornada}</span>
    `;
    els.upcomingList.appendChild(article);
  });
}

function filtrarPartidos(partidos) {
  const q = state.searchQuery.toLowerCase();
  return partidos.filter(p =>
    p.local.toLowerCase().includes(q) ||
    p.visitante.toLowerCase().includes(q)
  );
}

function filtrarProximos(proximos) {
  const q = state.searchQuery.toLowerCase();
  return proximos.filter(p =>
    p.local.toLowerCase().includes(q) ||
    p.visitante.toLowerCase().includes(q)
  );
}

// ---------- Noticia individual ----------
function renderNoticia() {
  if (!els.noticiaContainer || !state.noticia) return;
  els.noticiaContainer.hidden = false;
  const n = state.noticia;
  els.noticiaContainer.innerHTML = `
    <article class="noticia-card destacada">
      <div class="noticia-body" style="flex-direction: column;">
        <span class="noticia-cat">${escapeHtml(n.categoria)}</span>
        <h1 class="noticia-titulo" style="font-size: 28px; margin: 0 0 10px;">${escapeHtml(n.titulo)}</h1>
        <p class="noticia-fecha" style="margin-bottom: 16px;">${formatFecha(n.fecha)}</p>
        <p class="noticia-resumen" style="font-size: 16px; line-height: 1.7; margin: 0 0 16px;">${escapeHtml(n.resumen)}</p>
        <a href="noticias.html?provincia=${state.provincia}" class="nav-btn" style="display:inline-block; margin-top: 10px;">← Volver a noticias</a>
      </div>
    </article>
  `;
}

function formatFecha(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ---------- Buscador ----------
function initBuscador() {
  if (!els.searchInput) return;
  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (els.tabsContainer) {
      // Mantener la división activa actual, solo filtrar
      const active = els.tabsContainer.querySelector('.tab-btn.active');
      if (active) setDivision(active.dataset.id);
    }
    renderBuscadorTodos();
  });

  // Mostrar todos al inicio
  renderBuscadorTodos();
}

function renderBuscadorTodos() {
  if (!els.searchResults) return;
  els.searchResults.innerHTML = '';
  let total = 0;

  state.data.divisiones.forEach((div) => {
    const partidos = filtrarPartidos(div.partidos);
    const proximos = filtrarProximos(div.proximosPartidos);
    total += partidos.length + proximos.length;

    if (partidos.length > 0 || proximos.length > 0) {
      const seccion = document.createElement('section');
      seccion.style.marginBottom = '24px';
      seccion.innerHTML = `
        <h3 style="color:var(--accent-strong); font:700 18px var(--display); margin:0 0 12px;">${escapeHtml(div.nombre)} — ${escapeHtml(div.subtitulo)}</h3>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
          ${renderMatchCards(partidos, true)}
          ${renderMatchCards(proximos, false)}
        </div>
      `;
      els.searchResults.appendChild(seccion);
    }
  });

  if (els.searchCount) {
    els.searchCount.textContent = total;
  }

  if (total === 0) {
    els.searchResults.innerHTML = `<p style="padding:20px;text-align:center;color:var(--muted);">No se encontraron partidos que coincidan con "${escapeHtml(state.searchQuery)}".</p>`;
  }
}

function renderMatchCards(partidos, esResultado) {
  return partidos.map(p => `
    <div style="border:1px solid var(--line); border-radius:8px; padding:12px; min-width:200px; background:var(--surface);">
      <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; color:var(--muted); margin-bottom:6px;">
        <span>${p.fecha} · ${p.hora}</span>
        <span>${esResultado ? 'Resultado' : 'Próximo'}</span>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span style="font-weight:700;">${escapeHtml(p.local)}</span>
        <span style="font:800 20px var(--display);">${p.golesLocal}–${p.golesVisitante}</span>
        <span style="font-weight:700; text-align:right;">${escapeHtml(p.visitante)}</span>
      </div>
      <div style="font-size:12px; color:var(--muted); margin-top:6px;">${p.fechaPartido} · ${p.jornada}</div>
    </div>
  `).join('');
}

// ---------- Calendario ----------
function renderCalendario() {
  if (!els.calendarioContainer) return;
  els.calendarioContainer.innerHTML = '';

  // Agrupar todos los partidos de todas las divisiones por fechaPartido
  const grupos = {};
  state.data.divisiones.forEach((div) => {
    [...div.partidos, ...div.proximosPartidos.map(p => ({...p, esProximo: true}))].forEach(p => {
      const clave = p.fechaPartido || 'Sin fecha';
      if (!grupos[clave]) grupos[clave] = [];
      grupos[clave].push({ ...p, division: div.nombre });
    });
  });

  const fechasOrdenadas = Object.keys(grupos).sort((a, b) => {
    // Orden simple por día/mes (asume formato "25 oct", "24 oct")
    const meses = { 'ene':1,'feb':2,'mar':3,'abr':4,'may':5,'jun':6,'jul':7,'ago':8,'sep':9,'oct':10,'nov':11,'dic':12 };
    const pa = a.split(' '); const pb = b.split(' ');
    const da = parseInt(pa[0], 10); const db = parseInt(pb[0], 10);
    const ma = meses[pa[1]] || 0; const mb = meses[pb[1]] || 0;
    return ma !== mb ? ma - mb : da - db;
  });

  fechasOrdenadas.forEach(fecha => {
    const partidos = grupos[fecha];
    const dia = document.createElement('div');
    dia.style.marginBottom = '20px';
    dia.innerHTML = `
      <h3 style="color:var(--accent-strong); font:700 20px var(--display); margin:0 0 10px; border-bottom:2px solid var(--line); padding-bottom:6px;">${fecha}</h3>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${partidos.map(p => `
          <div style="border:1px solid var(--line); border-radius:8px; padding:12px 16px; background:var(--surface); display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div style="font:700 15px var(--display); color:var(--fg);">${escapeHtml(p.local)}</div>
              <div style="font:800 18px var(--display); color:var(--accent-strong);">${p.golesLocal !== undefined ? p.golesLocal + '–' + p.golesVisitante : 'vs'}</div>
            </div>
            <div style="font:700 15px var(--display); color:var(--fg); text-align:right;">
              <div>${escapeHtml(p.visitante)}</div>
              <div style="font-size:12px; color:var(--muted);">${p.division}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    els.calendarioContainer.appendChild(dia);
  });
}

// ---------- Envío de formularios ----------
async function enviarFormulario(form, btn, msg, textoOriginal) {
  const formData = new FormData(form);
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    btn.textContent = textoOriginal;
    btn.disabled = false;

    if (res.ok) {
      form.reset();
      msg.classList.add('visible');
      setTimeout(() => msg.classList.remove('visible'), 5000);
    } else {
      const data = await res.json().catch(() => ({}));
      msg.innerHTML = `<strong>Error al enviar.</strong> ${data.error || 'Intentalo de nuevo más tarde.'}`;
      msg.classList.add('visible');
      setTimeout(() => msg.classList.remove('visible'), 5000);
    }
  } catch (err) {
    btn.textContent = textoOriginal;
    btn.disabled = false;
    msg.innerHTML = `<strong>Error de conexión.</strong> Revisá tu internet e intentalo de nuevo.`;
    msg.classList.add('visible');
    setTimeout(() => msg.classList.remove('visible'), 5000);
  }
}

// ---------- Contacto ----------
function initContacto() {
  const form = document.getElementById('contacto-form');
  const msg = document.getElementById('mensaje-envio');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const textoOriginal = btn.textContent;
    btn.textContent = 'Enviando…';
    btn.disabled = true;

    enviarFormulario(form, btn, msg, textoOriginal);
  });
}

// ---------- Clubes ----------
async function cargarClubes() {
  const res = await fetch('data/clubes.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`No se pudieron cargar los clubes (${res.status})`);
  state.clubes = await res.json();
}

function renderClubes() {
  if (!els.clubesGrid || !state.clubes) return;
  els.clubesGrid.innerHTML = '';

  const q = state.clubFilter.toLowerCase();
  const filtrados = state.clubes.clubes.filter(c =>
    c.nombre.toLowerCase().includes(q) ||
    c.ciudad.toLowerCase().includes(q)
  );

  if (els.clubesCount) {
    els.clubesCount.textContent = `${filtrados.length} club${filtrados.length !== 1 ? 'es' : ''}`;
  }

  if (filtrados.length === 0) {
    els.clubesGrid.innerHTML = `<p class="no-resultados">No se encontraron clubes que coincidan con "${escapeHtml(state.clubFilter)}".</p>`;
    return;
  }

  filtrados.forEach((c) => {
    const card = document.createElement('article');
    card.className = 'club-card';
    card.style.borderLeft = `4px solid ${c.color}`;
    card.innerHTML = `
      <div class="club-mark" style="background:${c.color}">${c.nombre.charAt(0)}</div>
      <div class="club-body">
        <h2 class="club-nombre">${escapeHtml(c.nombre)}</h2>
        <span class="club-ciudad">${escapeHtml(c.ciudad)}</span>
        <p class="club-campo"><strong>Cancha</strong>${escapeHtml(c.cancha)}</p>
        <p class="club-campo"><strong>Dirección</strong>${escapeHtml(c.direccion)}</p>
        <p class="club-campo"><strong>Teléfono</strong><a href="tel:${c.telefono}">${escapeHtml(c.telefono)}</a></p>
        <p class="club-campo"><strong>Email</strong><a href="mailto:${c.email}">${escapeHtml(c.email)}</a></p>
        <p class="club-campo"><strong>Instagram</strong><a href="https://instagram.com/${c.instagram.replace('@','')}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.instagram)}</a></p>
        <div class="club-divisiones">
          ${c.divisiones.map(d => `<span>${escapeHtml(d)}</span>`).join('')}
        </div>
        <div class="club-contacto">
          <a href="sumate.html?club=${c.id}">Sumarme a este club →</a>
        </div>
      </div>
    `;
    els.clubesGrid.appendChild(card);
  });
}

// ---------- Galería ----------
const GALERIA_FOTOS = [
  { id: 1, titulo: 'Tercer tiempo - San Fernando', fecha: '25 oct 2026', filtro: 'tercer-tiempo', color: '#0b7655', emoji: '🍻' },
  { id: 2, titulo: 'Partido Caballeros A', fecha: '25 oct 2026', filtro: 'partidos', color: '#c05044', emoji: '🏑' },
  { id: 3, titulo: 'Sub-19 Femenino en acción', fecha: '24 oct 2026', filtro: 'inferiores', color: '#1f4e79', emoji: '🏑' },
  { id: 4, titulo: 'Damas A - Hurling vs Mitre', fecha: '24 oct 2026', filtro: 'partidos', color: '#8b0000', emoji: '🏐' },
  { id: 5, titulo: 'Entrenamiento inferiores', fecha: '23 oct 2026', filtro: 'inferiores', color: '#0044cc', emoji: '🏃‍♀️' },
  { id: 6, titulo: 'Tercer tiempo - Quilmes', fecha: '22 oct 2026', filtro: 'tercer-tiempo', color: '#2e5a88', emoji: '🍕' },
  { id: 7, titulo: 'Caballeros B - Lomas vs San Martín', fecha: '24 oct 2026', filtro: 'partidos', color: '#ff6b00', emoji: '🥅' },
  { id: 8, titulo: 'Sub-19 Masculino - DUCLO', fecha: '24 oct 2026', filtro: 'inferiores', color: '#0073e6', emoji: '🏑' },
  { id: 9, titulo: 'Tercer tiempo - Ciudad', fecha: '25 oct 2026', filtro: 'tercer-tiempo', color: '#e30613', emoji: '🥪' },
  { id: 10, titulo: 'Damas C - San Isidro B', fecha: '24 oct 2026', filtro: 'partidos', color: '#6b4226', emoji: '🏐' },
  { id: 11, titulo: 'Caballeros A - Mitre vs GEBA', fecha: '25 oct 2026', filtro: 'partidos', color: '#2d5a27', emoji: '🥅' },
  { id: 12, titulo: 'Previa del partido', fecha: '24 oct 2026', filtro: 'partidos', color: '#0b7655', emoji: '📋' },
];

function renderGaleria() {
  if (!els.galeriaGrid) return;
  els.galeriaGrid.innerHTML = '';

  const filtrados = GALERIA_FOTOS.filter(f =>
    state.galeriaFiltro === 'todos' || f.filtro === state.galeriaFiltro
  );

  filtrados.forEach((f) => {
    const item = document.createElement('article');
    item.className = 'galeria-item';
    item.style.borderLeft = `4px solid ${f.color}`;
    item.innerHTML = `
      <div class="galeria-placeholder" style="background:${f.color}22;">
        <span class="icon">${f.emoji}</span>
        <div class="galeria-titulo">${escapeHtml(f.titulo)}</div>
        <div class="galeria-sub">${escapeHtml(f.fecha)}</div>
      </div>
    `;
    item.addEventListener('click', () => abrirModal(f));
    els.galeriaGrid.appendChild(item);
  });

  // Filtros
  Array.from(document.querySelectorAll('.galeria-btn')).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filtro === state.galeriaFiltro);
    btn.addEventListener('click', () => {
      state.galeriaFiltro = btn.dataset.filtro;
      renderGaleria();
    });
  });
}

function abrirModal(foto) {
  if (!els.modal || !els.modalImagen) return;
  els.modalImagen.style.background = `${foto.color}22`;
  els.modalImagen.innerHTML = `
    <span class="icon" style="font-size:48px;">${foto.emoji}</span>
    <div class="modal-titulo">${escapeHtml(foto.titulo)}</div>
    <div class="modal-fecha">${escapeHtml(foto.fecha)}</div>
  `;
  els.modal.classList.add('visible');
}

function cerrarModal() {
  if (els.modal) els.modal.classList.remove('visible');
}

// ---------- Sumate ----------
function initSumate() {
  if (!els.sumateClubSelect || !state.clubes) return;

  // Llenar select de clubes
  state.clubes.clubes.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.nombre} — ${c.ciudad}`;
    els.sumateClubSelect.appendChild(opt);
  });

  // Seleccionar club por query param si existe
  const urlParams = new URLSearchParams(window.location.search);
  const clubParam = urlParams.get('club');
  if (clubParam && state.clubes.clubes.some(c => c.id === clubParam)) {
    els.sumateClubSelect.value = clubParam;
  }

  // Formulario
  const form = document.getElementById('sumate-form');
  const msg = document.getElementById('mensaje-envio');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const textoOriginal = btn.textContent;
    btn.textContent = 'Enviando…';
    btn.disabled = true;

    enviarFormulario(form, btn, msg, textoOriginal);
  });
}

// ---------- Club detalle ----------
function renderClub() {
  const urlParams = new URLSearchParams(window.location.search);
  const clubId = urlParams.get('id');
  if (!clubId) {
    document.getElementById('club-error').hidden = false;
    document.getElementById('club-error').textContent = 'ID de club no especificado';
    return;
  }

  const club = state.clubes.clubes.find(c => c.id === clubId);
  if (!club) {
    document.getElementById('club-error').hidden = false;
    document.getElementById('club-error').textContent = 'Club no encontrado';
    return;
  }

  document.getElementById('club-loader').hidden = true;
  document.getElementById('club-detail').hidden = false;
  document.title = `Hockey Plus — ${escapeHtml(club.nombre)}`;

  // Header del club
  if (els.clubHeader) {
    els.clubHeader.innerHTML = `
      <div class="club-detail-mark" style="background:${club.color}">${club.nombre.charAt(0)}</div>
      <div class="club-detail-info">
        <h1>${escapeHtml(club.nombre)}</h1>
        <div class="club-ciudad">${escapeHtml(club.ciudad)}</div>
        <div class="club-divisiones">${club.divisiones.map(d => `<span>${escapeHtml(d)}</span>`).join('')}</div>
        <div class="club-detail-contact">
          <p><strong>Cancha</strong> ${escapeHtml(club.cancha)}</p>
          <p><strong>Dirección</strong> ${escapeHtml(club.direccion)}</p>
          <p><strong>Teléfono</strong> <a href="tel:${club.telefono}">${escapeHtml(club.telefono)}</a></p>
          <p><strong>Email</strong> <a href="mailto:${club.email}">${escapeHtml(club.email)}</a></p>
          <p><strong>Instagram</strong> <a href="https://instagram.com/${club.instagram.replace('@','')}" target="_blank" rel="noopener noreferrer">${escapeHtml(club.instagram)}</a></p>
        </div>
      </div>
    `;
  }

  // Buscar partidos del club (local o visitante) en todas las divisiones de la provincia
  const partidosClub = [];
  const clubNombreLower = club.nombre.toLowerCase();
  state.data.divisiones.forEach((div) => {
    [...div.partidos, ...div.proximosPartidos].forEach((p) => {
      if (p.local.toLowerCase() === clubNombreLower || p.visitante.toLowerCase() === clubNombreLower) {
        partidosClub.push({ ...p, division: div.nombre });
      }
    });
  });

  // Ordenar: resultados primero (con goles), luego próximos
  partidosClub.sort((a, b) => {
    const aTieneResultado = a.golesLocal !== undefined;
    const bTieneResultado = b.golesLocal !== undefined;
    if (aTieneResultado && !bTieneResultado) return -1;
    if (!aTieneResultado && bTieneResultado) return 1;
    return 0;
  });

  if (els.clubMatches) {
    if (partidosClub.length === 0) {
      els.clubMatches.innerHTML = `<p class="no-partidos">Este club no tiene partidos registrados en la provincia seleccionada.</p>`;
    } else {
      els.clubMatches.innerHTML = partidosClub.map((p) => `
        <div class="club-match-card">
          <div class="match-teams">
            <span class="club-name">${escapeHtml(p.local)}</span>
            ${p.golesLocal !== undefined
              ? `<span class="score">${p.golesLocal}–${p.golesVisitante}</span><span class="vs">vs</span>`
              : `<span class="vs">vs</span>`}
            <span class="club-name away">${escapeHtml(p.visitante)}</span>
          </div>
          <div class="match-meta">${p.fechaPartido} · <span class="jornada">Jornada ${p.jornada}</span> · ${escapeHtml(p.division)}</div>
        </div>
      `).join('');
    }
  }
}

// ---------- Goleo ----------
async function cargarDivisionesGoleo(provinciaId) {
  if (!els.divisionSelect) return;
  els.divisionSelect.innerHTML = '<option value="">Cargando divisiones…</option>';
  const res = await fetch(`data/${provinciaId}.json`, { cache: 'no-cache' });
  if (!res.ok) {
    els.divisionSelect.innerHTML = '<option value="">Error al cargar divisiones</option>';
    return;
  }
  const data = await res.json();
  els.divisionSelect.innerHTML = '<option value="">Seleccioná una división</option>';
  data.divisiones.forEach((div) => {
    const opt = document.createElement('option');
    opt.value = div.id;
    opt.textContent = div.nombre;
    if (state.goleoDivisionId === div.id) opt.selected = true;
    els.divisionSelect.appendChild(opt);
  });
}

function calcularGoleadores(divisionId) {
  if (!state.data || !state.data.divisiones) return [];
  const div = state.data.divisiones.find((d) => d.id === divisionId);
  if (!div) return [];

  const golesPorClub = {};

  const procesarPartido = (p) => {
    if (p.golesLocal === undefined || p.golesVisitante === undefined) return;
    // Goles a favor y en contra para local
    if (!golesPorClub[p.local]) {
      golesPorClub[p.local] = { club: p.local, PJ: 0, GF: 0, GC: 0 };
    }
    if (!golesPorClub[p.visitante]) {
      golesPorClub[p.visitante] = { club: p.visitante, PJ: 0, GF: 0, GC: 0 };
    }
    golesPorClub[p.local].PJ++;
    golesPorClub[p.visitante].PJ++;
    golesPorClub[p.local].GF += p.golesLocal;
    golesPorClub[p.local].GC += p.golesVisitante;
    golesPorClub[p.visitante].GF += p.golesVisitante;
    golesPorClub[p.visitante].GC += p.golesLocal;
  };

  div.partidos.forEach(procesarPartido);
  div.proximosPartidos.forEach((p) => {
    if (p.golesLocal !== undefined) procesarPartido(p);
  });

  const goleadores = Object.values(golesPorClub).map((c) => ({
    ...c,
    DG: c.GF - c.GC,
    promedio: c.PJ > 0 ? (c.GF / c.PJ) : 0,
  }));

  // Ordenar por GF descendente, luego por DG descendente
  goleadores.sort((a, b) => b.GF - a.GF || b.DG - a.DG || b.club.localeCompare(a.club));

  return goleadores;
}

function renderGoleadores() {
  if (!els.goleoLoader || !els.goleoContent || !els.goleoError || !els.goleoTableBody) return;

  els.goleoLoader.hidden = false;
  els.goleoContent.hidden = true;
  els.goleoError.hidden = true;

  if (!state.goleoDivisionId) {
    els.goleoLoader.hidden = true;
    els.goleoError.hidden = false;
    els.goleoError.textContent = 'Seleccioná una división para ver las estadísticas de goleo.';
    return;
  }

  const goleadores = calcularGoleadores(state.goleoDivisionId);
  const div = state.data.divisiones.find((d) => d.id === state.goleoDivisionId);

  if (els.goleoDivisionTitle) els.goleoDivisionTitle.textContent = div ? div.nombre : 'División';
  if (els.goleoDivisionSub) els.goleoDivisionSub.textContent = div ? div.subtitulo : '';

  if (goleadores.length === 0) {
    els.goleoLoader.hidden = true;
    els.goleoContent.hidden = false;
    els.goleoTableBody.innerHTML = `<tr><td colspan="7" class="no-goleo">No hay datos de goleo para esta división.</td></tr>`;
    return;
  }

  els.goleoTableBody.innerHTML = goleadores.map((g, i) => `
    <tr>
      <td class="pos">${i + 1}</td>
      <td class="club">${escapeHtml(g.club)}</td>
      <td class="stat">${g.PJ}</td>
      <td class="stat goles">${g.GF}</td>
      <td class="stat">${g.GC}</td>
      <td class="stat">${g.DG >= 0 ? '+' : ''}${g.DG}</td>
      <td class="stat">${g.promedio.toFixed(2)}</td>
    </tr>
  `).join('');

  els.goleoLoader.hidden = true;
  els.goleoContent.hidden = false;
}

// ---------- Utils ----------
function escapeHtml(text) {
  if (text == null) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

init();

// ---------- Exportación CSV/JSON ----------

function escapeCSV(value) {
  if (value == null) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadCSV(rows, filename) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.map(escapeCSV).join(','),
    ...rows.map(r => headers.map(h => escapeCSV(r[h])).join(','))
  ].join('\r\n');
  downloadBlob(csv, filename + '.csv', 'text/csv;charset=utf-8');
}

function downloadJSON(data, filename) {
  const json = JSON.stringify(data, null, 2);
  downloadBlob(json, filename + '.json', 'application/json;charset=utf-8');
}

function exportPartidos(div, tipo = 'todos') {
  let rows = [];
  if (tipo === 'todos' || tipo === 'resultados') {
    div.partidos.forEach(p => {
      rows.push({
        Tipo: 'Resultado',
        Fecha: p.fecha,
        Hora: p.hora,
        Local: p.local,
        'Goles Local': p.golesLocal,
        'Goles Visitante': p.golesVisitante,
        Visitante: p.visitante,
        'Fecha Partido': p.fechaPartido,
        Jornada: p.jornada
      });
    });
  }
  if (tipo === 'todos' || tipo === 'proximos') {
    div.proximosPartidos.forEach(p => {
      rows.push({
        Tipo: 'Próximo',
        Fecha: p.fecha,
        Hora: p.hora,
        Local: p.local,
        'Goles Local': p.golesLocal !== undefined ? p.golesLocal : '',
        'Goles Visitante': p.golesVisitante !== undefined ? p.golesVisitante : '',
        Visitante: p.visitante,
        'Fecha Partido': p.fechaPartido,
        Jornada: p.jornada
      });
    });
  }
  const safeName = `${state.provincia}-${div.id}-partidos`.replace(/\s+/g, '-').toLowerCase();
  downloadCSV(rows, safeName);
}

function exportPosiciones(div) {
  const rows = div.posiciones.map((t, i) => ({
    Posición: i + 1,
    Club: t.club,
    PJ: t.PJ,
    PG: t.PG,
    PE: t.PE,
    PP: t.PP,
    GF: t.GF,
    GC: t.GC,
    DG: t.DG,
    PTS: t.PTS
  }));
  const safeName = `${state.provincia}-${div.id}-posiciones`.replace(/\s+/g, '-').toLowerCase();
  downloadCSV(rows, safeName);
}

function exportGoleo() {
  if (!state.goleoDivisionId) return;
  const goleadores = calcularGoleadores(state.goleoDivisionId);
  const div = state.data.divisiones.find((d) => d.id === state.goleoDivisionId);
  const rows = goleadores.map((g, i) => ({
    Posición: i + 1,
    Club: g.club,
    PJ: g.PJ,
    GF: g.GF,
    GC: g.GC,
    DG: g.DG,
    Promedio: g.promedio.toFixed(2)
  }));
  const safeName = `${state.provincia}-${state.goleoDivisionId}-goleo`.replace(/\s+/g, '-').toLowerCase();
  downloadCSV(rows, safeName);
}

function exportClubes() {
  if (!state.clubes) return;
  const rows = state.clubes.clubes.map(c => ({
    ID: c.id,
    Nombre: c.nombre,
    Ciudad: c.ciudad,
    Cancha: c.cancha,
    Dirección: c.direccion,
    Teléfono: c.telefono,
    Email: c.email,
    Instagram: c.instagram,
    Divisiones: c.divisiones.join(', ')
  }));
  downloadCSV(rows, 'clubes-hockey-plus'.replace(/\s+/g, '-').toLowerCase());
}
