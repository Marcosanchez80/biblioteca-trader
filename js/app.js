(() => {
  'use strict';

  const { libros, categorias, rutas } = window.BIBLIOTECA;
  const { esc, html: portada } = window.Portadas;
  const $ = s => document.querySelector(s);
  const main = $('#contenido'), ficha = $('#ficha'), inputQ = $('#q'), aviso = $('#aviso');

  const porId = new Map(libros.map(l => [l.id, l]));
  const nombreCat = new Map(categorias.map(c => [c.id, c.nombre]));
  const NIVELES = ['Principiante', 'Intermedio', 'Avanzado'];
  const ESTADOS = [['por-leer', 'Por leer'], ['leyendo', 'Leyendo'], ['completado', 'Completado']];
  const nombreEstado = new Map(ESTADOS);
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

  const gratisEs = l => l.libre?.idioma === 'es';
  const autorAnio = l => esc(l.autor) + (l.anio ? `, <span class="num">${l.anio}</span>` : '');

  // Sin acentos ni mayúsculas: "analisis tecnico" encuentra "Análisis Técnico".
  const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const indice = new Map(libros.map(l => [l.id, normal(
    [l.titulo, l.original, l.autor, l.anio || '', l.dificultad, gratisEs(l) ? 'gratis español' : '', ...l.claves, ...l.categorias.map(c => nombreCat.get(c))].join(' '))]));

  /* ---------- Almacenamiento local ---------- */
  const CLAVE = 'biblioteca-trader:v1';
  let guardado = leer();

  function leer() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE)) || {};
      return {
        estados: Object.fromEntries(Object.entries(d.estados || {}).filter(([id, e]) => porId.has(id) && nombreEstado.has(e))),
        favoritos: Array.isArray(d.favoritos) ? d.favoritos.filter(id => porId.has(id)) : []
      };
    } catch { return { estados: {}, favoritos: [] }; }
  }
  function guardar(mensaje) {
    try { localStorage.setItem(CLAVE, JSON.stringify(guardado)); avisar(mensaje); }
    catch { avisar('El navegador no permite guardar. El cambio se perderá al cerrar.'); }
    pintar();
  }
  const esFav = id => guardado.favoritos.includes(id);
  function alternarFav(id) {
    const estaba = esFav(id);
    guardado.favoritos = estaba ? guardado.favoritos.filter(x => x !== id) : [...guardado.favoritos, id];
    guardar(estaba ? 'Quitado de favoritos' : 'Guardado en favoritos');
  }
  function cambiarEstado(id, estado) {
    if (guardado.estados[id] === estado) { delete guardado.estados[id]; guardar('Quitado de tu estantería'); }
    else { guardado.estados[id] = estado; guardar(`Marcado como «${nombreEstado.get(estado)}»`); }
  }

  let relojAviso;
  function avisar(texto) {
    // Un <dialog> modal tapa al resto de la página: el aviso se muda dentro mientras esté abierto.
    (ficha.open ? ficha : document.body).append(aviso);
    aviso.textContent = texto;
    aviso.classList.add('visible');
    clearTimeout(relojAviso);
    relojAviso = setTimeout(() => aviso.classList.remove('visible'), 2200);
  }

  /* ---------- Estado de la vista y rutas (#/...) ---------- */
  const filtros = { q: '', cats: new Set(), niveles: new Set(), gratis: false, orden: 'gratis' };
  let vista = 'catalogo', abierto = null, modo = null, verDescarga = false;
  const hashDe = v => v === 'catalogo' ? '#/' : `#/${v}`;

  function enrutar() {
    const [, a = '', b = ''] = location.hash.split('/');
    const antes = vista, abiertoAntes = abierto, modoAntes = modo;
    if ((a === 'libro' || a === 'resumen') && porId.has(b)) { abierto = b; modo = a; }
    else {
      abierto = modo = null;
      vista = a === 'rutas' || a === 'estanteria' ? a : 'catalogo';
    }
    if (abierto !== abiertoAntes) verDescarga = false;
    pintar();
    if (vista !== antes) scrollTo(0, 0);
    if (abierto && (abierto !== abiertoAntes || modo !== modoAntes)) {
      ficha.scrollTop = 0;
      $('#ficha-titulo').focus({ preventScroll: true });
    }
    document.title = (abierto ? porId.get(abierto).titulo + ' · ' : '') + 'Biblioteca del Trader';
  }
  const cerrarFicha = () => location.replace(hashDe(vista));

  /* ---------- Piezas ---------- */
  const nivel = d => {
    const n = NIVELES.indexOf(d) + 1;
    return `<span class="nivel n${n}"><svg viewBox="0 0 14 12" aria-hidden="true">${[1, 2, 3].map(i =>
      `<rect class="${i <= n ? 'on' : ''}" x="${(i - 1) * 5}" y="${12 - i * 4}" width="3.500" height="${i * 4}"/>`).join('')}</svg>${esc(d)}</span>`;
  };
  const corazon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.500h10v15l-5-4-5 4z"/></svg>';

  const tarjeta = l => {
    const e = guardado.estados[l.id];
    return `<li class="tarjeta">
      ${portada(l)}
      <button class="fav" data-fav="${l.id}" data-k="fav-${l.id}" aria-pressed="${esFav(l.id)}" aria-label="Favorito: ${esc(l.titulo)}">${corazon}</button>
      ${e ? `<span class="estado e-${e}">${nombreEstado.get(e)}</span>` : ''}
      <h3><a href="#/libro/${l.id}" data-k="libro-${l.id}">${esc(l.titulo)}</a></h3>
      <p class="autor">${autorAnio(l)}</p>
      <p class="meta"><span class="cat">${esc(nombreCat.get(l.categorias[0]))}</span>${nivel(l.dificultad)}${gratisEs(l) ? '<span class="gratis">Gratis en español</span>' : ''}</p>
    </li>`;
  };

  /* ---------- Catálogo ---------- */
  const palabras = () => normal(filtros.q).split(/\s+/).filter(Boolean);
  function coincide(l, omitir) {
    const texto = indice.get(l.id);
    return palabras().every(p => texto.includes(p))
      && (omitir === 'gratis' || !filtros.gratis || gratisEs(l))
      && (omitir === 'cats' || !filtros.cats.size || l.categorias.some(c => filtros.cats.has(c)))
      && (omitir === 'niveles' || !filtros.niveles.size || filtros.niveles.has(l.dificultad));
  }
  const ordenes = {
    gratis: ['Gratis primero', (a, b) => gratisEs(b) - gratisEs(a) || a.titulo.localeCompare(b.titulo, 'es')],
    titulo: ['Título', (a, b) => a.titulo.localeCompare(b.titulo, 'es')],
    dificultad: ['Dificultad', (a, b) => NIVELES.indexOf(a.dificultad) - NIVELES.indexOf(b.dificultad) || a.titulo.localeCompare(b.titulo, 'es')],
    recientes: ['Más recientes', (a, b) => (b.anio ?? -Infinity) - (a.anio ?? -Infinity) || 0],
    antiguos: ['Más antiguos', (a, b) => (a.anio ?? Infinity) - (b.anio ?? Infinity) || 0]
  };

  function vistaCatalogo() {
    const lista = libros.filter(l => coincide(l)).sort(ordenes[filtros.orden][1]);
    const opcion = (tipo, id, nombre, n) => `<button class="opcion" data-filtro="${tipo}" data-valor="${id}" data-k="f-${id}" aria-pressed="${filtros[tipo].has(id)}">
      <span>${esc(nombre)}</span><span class="num">${n}</span></button>`;
    const sinCat = libros.filter(l => coincide(l, 'cats')), sinNivel = libros.filter(l => coincide(l, 'niveles'));
    const activos = filtros.cats.size + filtros.niveles.size + filtros.gratis + (filtros.q.trim() ? 1 : 0);

    return `<div class="catalogo">
      <aside class="filtros" aria-label="Filtros">
        <button class="opcion solo-gratis" data-gratis data-k="gratis" aria-pressed="${filtros.gratis}">
          <span>Gratis en español</span><span class="num">${libros.filter(l => coincide(l, 'gratis') && gratisEs(l)).length}</span></button>
        <h2 id="t-cat">Categoría</h2>
        <div class="grupo" role="group" aria-labelledby="t-cat">
          ${categorias.map(c => opcion('cats', c.id, c.nombre, sinCat.filter(l => l.categorias.includes(c.id)).length)).join('')}
        </div>
        <h2 id="t-niv">Dificultad</h2>
        <div class="grupo" role="group" aria-labelledby="t-niv">
          ${NIVELES.map(n => opcion('niveles', n, n, sinNivel.filter(l => l.dificultad === n).length)).join('')}
        </div>
      </aside>
      <section aria-labelledby="t-lista">
        <div class="cabecera">
          <h1 id="t-lista" aria-live="polite">${activos ? plural(lista.length, 'libro encontrado', 'libros encontrados') : plural(lista.length, 'libro', 'libros') + ' sobre mercados'}</h1>
          ${activos ? '<button class="enlace" data-limpiar data-k="limpiar">Quitar filtros</button>' : ''}
          <label class="orden">Ordenar por
            <select id="orden" data-k="orden">${Object.entries(ordenes).map(([k, [n]]) => `<option value="${k}"${k === filtros.orden ? ' selected' : ''}>${n}</option>`).join('')}</select>
          </label>
        </div>
        ${lista.length ? `<ul class="rejilla">${lista.map(tarjeta).join('')}</ul>` : `<div class="vacio">
          <p>Ningún libro coincide${filtros.q.trim() ? ` con «${esc(filtros.q.trim())}»` : ''} y los filtros elegidos.</p>
          <button class="boton" data-limpiar>Ver todo el catálogo</button></div>`}
      </section>
    </div>`;
  }

  /* ---------- Rutas ---------- */
  function vistaRutas() {
    return `<div class="ancho">
      <h1>Rutas de aprendizaje</h1>
      <p class="intro">Cada ruta es un orden de lectura. Al marcar un libro como completado avanzas en todas las rutas que lo incluyen.</p>
      ${rutas.map(r => {
        const hechos = r.pasos.filter(p => guardado.estados[p.libro] === 'completado').length;
        const sig = r.pasos.find(p => guardado.estados[p.libro] !== 'completado');
        return `<section class="ruta" aria-labelledby="r-${r.id}">
          <div class="ruta-info">
            <h2 id="r-${r.id}">${esc(r.titulo)}</h2>
            <p>${esc(r.descripcion)}</p>
            <p class="meta">${nivel(r.nivel)}<span>${hechos} de ${r.pasos.length} completados</span></p>
            <div class="progreso" aria-hidden="true"><i style="width:${hechos / r.pasos.length * 100}%"></i></div>
            ${sig ? `<a class="boton" href="#/libro/${sig.libro}" data-k="sig-${r.id}">${hechos ? 'Continuar la ruta' : 'Empezar la ruta'}</a>` : '<p class="hecha">Ruta completada</p>'}
          </div>
          <ol class="pasos">${r.pasos.map((p, i) => {
            const l = porId.get(p.libro), e = guardado.estados[l.id];
            return `<li class="${e ? 'e-' + e : ''}">
              <span class="marca-paso">${e === 'completado' ? '<svg viewBox="0 0 12 12" role="img" aria-label="Completado"><path d="m2 6 3 3 5-6"/></svg>' : i + 1}</span>
              ${portada(l)}
              <div><h3><a href="#/libro/${l.id}" data-k="paso-${r.id}-${i}">${esc(l.titulo)}</a></h3>
              <p class="autor">${esc(l.autor)}${e && e !== 'completado' ? ` · <span class="txt-estado">${nombreEstado.get(e)}</span>` : ''}</p>
              <p>${esc(p.motivo)}</p></div></li>`;
          }).join('')}</ol>
        </section>`;
      }).join('')}
    </div>`;
  }

  /* ---------- Estantería ---------- */
  function vistaEstanteria() {
    // La altura del lomo depende del título para que la balda parezca real y nunca lo corte.
    const lomo = (l, k) => `<li><a class="lomo tono-${l.portada?.tono || 'tinta'}" style="height:${Math.min(300, 150 + l.titulo.length * 3.2)}px"
      href="#/libro/${l.id}" data-k="${k}-${l.id}" title="${esc(l.titulo)}"><span>${esc(l.titulo)}</span></a></li>`;
    const balda = (id, nombre, lista, vacio) => `<section class="balda" aria-labelledby="b-${id}">
      <h2 id="b-${id}">${nombre} <span class="num">${lista.length}</span></h2>
      ${lista.length ? `<ul>${lista.map(l => lomo(l, id)).join('')}</ul>` : `<p>${vacio}</p>`}</section>`;
    const con = e => libros.filter(l => guardado.estados[l.id] === e);
    const vacia = !guardado.favoritos.length && !Object.keys(guardado.estados).length;
    return `<div class="ancho">
      <h1>Mi estantería</h1>
      <p class="intro">${vacia ? 'Todavía está vacía. Abre un libro y márcalo como «Por leer», «Leyendo» o «Completado» para colocarlo aquí.'
        : 'Abre un lomo para cambiar su estado. Todo se guarda en este navegador, sin registro.'}</p>
      ${vacia ? '<a class="boton" href="#/">Explorar el catálogo</a>' : `
      ${balda('leyendo', 'Leyendo', con('leyendo'), 'No tienes ninguna lectura en curso.')}
      ${balda('por-leer', 'Por leer', con('por-leer'), 'No tienes libros pendientes.')}
      ${balda('completado', 'Completados', con('completado'), 'Aquí irán los libros que termines.')}
      ${balda('fav', 'Favoritos', guardado.favoritos.map(id => porId.get(id)), 'Usa el marcador de una portada para guardarla aquí.')}`}
    </div>`;
  }

  /* ---------- Ficha y resumen ---------- */
  const cerrar = '<button class="cerrar" data-cerrar data-k="cerrar" aria-label="Cerrar"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>';

  // Obras gratuitas en español del mismo tema: primero las que comparten categoría principal.
  const alternativas = l => libros
    .filter(x => gratisEs(x) && x.id !== l.id && x.categorias.some(c => l.categorias.includes(c)))
    .sort((a, b) => (b.categorias[0] === l.categorias[0]) - (a.categorias[0] === l.categorias[0]))
    .slice(0, 3);

  function htmlDescarga(l) {
    const q = encodeURIComponent(`${l.titulo} ${l.autor}`);
    const ext = (url, t) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${t}<span class="solo-lector"> (se abre en otra pestaña)</span></a>`;
    const otras = alternativas(l);
    return `<div class="descarga" id="descarga">
      ${l.libre ? `<p><strong>Gratis en ${gratisEs(l) ? 'español' : 'inglés'}</strong> (${esc(l.libre.formatos)}). ${esc(l.libre.nota)}</p>
        <p>${ext(l.libre.url, gratisEs(l) ? 'Abrir el libro en español' : 'Abrir el libro en inglés')}</p>` : ''}
      ${gratisEs(l) ? '' : `
        ${otras.length ? `<p><strong>Gratis y en español sobre este tema:</strong></p>
        <ul>${otras.map(x => `<li><a href="#/libro/${x.id}">${esc(x.titulo)}</a>, ${esc(x.autor)}</li>`).join('')}</ul>` : ''}
        <p>La edición en español de este libro tiene derechos de autor y suele ser de pago. Búscala en
        ${ext(`https://www.google.com/search?tbm=bks&lr=lang_es&q=${q}`, 'Google Books')} o en
        ${ext(`https://search.worldcat.org/search?q=${q}`, 'bibliotecas (WorldCat)')}, donde el préstamo es gratis.</p>`}
    </div>`;
  }

  function htmlFicha(l) {
    const e = guardado.estados[l.id], fav = esFav(l.id);
    const enRutas = rutas.filter(r => r.pasos.some(p => p.libro === l.id));
    return `${cerrar}<article class="detalle">
      <div class="lado">${portada(l)}</div>
      <div class="cuerpo">
        <h2 id="ficha-titulo" tabindex="-1">${esc(l.titulo)}</h2>
        <p class="autor">${autorAnio(l)}${l.original !== l.titulo ? `<br><i lang="en">${esc(l.original)}</i>` : ''}</p>
        <p class="meta">${l.categorias.map(c => `<span class="cat">${esc(nombreCat.get(c))}</span>`).join('')}${nivel(l.dificultad)}${gratisEs(l) ? '<span class="gratis">Gratis en español</span>' : ''}</p>
        <div class="acciones">
          <a class="boton primario" href="#/resumen/${l.id}" data-k="resumen">Leer resumen</a>
          <button class="boton" data-descarga data-k="descarga" aria-expanded="${verDescarga}">${gratisEs(l) ? 'Descargar gratis' : l.libre ? 'Descargar en inglés' : 'Dónde conseguirlo'}</button>
          <button class="boton favorito" data-fav="${l.id}" data-k="fav" aria-pressed="${fav}">${corazon}${fav ? 'En favoritos' : 'Guardar en favoritos'}</button>
        </div>
        ${verDescarga ? htmlDescarga(l) : ''}
        <div class="selector" role="group" aria-label="Estado de lectura">
          ${ESTADOS.map(([id, n]) => `<button data-estado="${id}" data-k="e-${id}" aria-pressed="${e === id}">${n}</button>`).join('')}
        </div>
        <h3>Sinopsis</h3><p>${esc(l.sinopsis)}</p>
        <h3>Puntos clave</h3><ul class="ideas">${l.ideas.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
        <h3>Para quién es</h3><p>${esc(l.perfil)}</p>
        ${enRutas.length ? `<h3>Aparece en</h3><p>${enRutas.map(r => `<a href="#/rutas" data-ruta="${r.id}">${esc(r.titulo)}</a>`).join('<br>')}</p>` : ''}
      </div>
    </article>`;
  }

  function htmlResumen(l) {
    const completo = guardado.estados[l.id] === 'completado';
    const min = Math.max(1, Math.round([l.sinopsis, ...l.ideas, ...l.resumen.map(s => s.p)].join(' ').split(/\s+/).length / 200));
    return `${cerrar}<article class="lectura">
      <a class="volver" href="#/libro/${l.id}" data-k="volver">← Volver a la ficha</a>
      <h2 id="ficha-titulo" tabindex="-1">${esc(l.titulo)}</h2>
      <p class="autor">${autorAnio(l)}. Resumen de ${plural(min, 'minuto', 'minutos')}.</p>
      <p class="entrada">${esc(l.sinopsis)}</p>
      ${l.resumen.map(s => `<h3>${esc(s.t)}</h3><p>${esc(s.p)}</p>`).join('')}
      <h3>Para recordar</h3><ul class="ideas">${l.ideas.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
      <div class="acciones">
        <button class="boton" data-imprimir data-k="imprimir">Guardar resumen en PDF</button>
        <button class="boton" data-estado="completado" data-k="e-completado" aria-pressed="${completo}">${completo ? 'Libro completado' : 'Marcar libro como completado'}</button>
      </div>
    </article>`;
  }

  /* ---------- Pintado ---------- */
  function pintar() {
    const activo = document.activeElement, foco = activo?.dataset?.k, enFicha = ficha.contains(activo);
    aviso.remove(); // para que no se pierda al reescribir la ficha
    const tiras = [...main.querySelectorAll('.grupo')].map(g => g.scrollLeft); // desplazamiento de los filtros en móvil
    main.innerHTML = { catalogo: vistaCatalogo, rutas: vistaRutas, estanteria: vistaEstanteria }[vista]();
    main.querySelectorAll('.grupo').forEach((g, i) => { g.scrollLeft = tiras[i] || 0; });
    document.querySelectorAll('.nav a').forEach(a =>
      a.dataset.vista === vista ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));

    if (abierto) {
      const l = porId.get(abierto);
      ficha.innerHTML = modo === 'resumen' ? htmlResumen(l) : htmlFicha(l);
      if (!ficha.open) ficha.showModal();
    } else if (ficha.open) {
      const id = ficha.dataset.id;
      ficha.close();
      main.querySelector(`a[href="#/libro/${id}"]`)?.focus({ preventScroll: true });
    }
    if (abierto) ficha.dataset.id = abierto;
    document.documentElement.classList.toggle('con-ficha', !!abierto);
    (ficha.open ? ficha : document.body).append(aviso);
    if (foco) (enFicha && ficha.open ? ficha : main).querySelector(`[data-k="${foco}"]`)?.focus({ preventScroll: true });
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', ev => {
    if (ev.target === ficha) return cerrarFicha(); // clic en el fondo
    const el = ev.target.closest('button, a');
    if (!el) return;
    const d = el.dataset;
    if ('saltar' in d) { ev.preventDefault(); main.focus(); }
    else if (d.fav) alternarFav(d.fav);
    else if (d.estado) cambiarEstado(abierto, d.estado);
    else if (d.filtro) {
      const s = filtros[d.filtro];
      s.has(d.valor) ? s.delete(d.valor) : s.add(d.valor);
      pintar();
    }
    else if ('gratis' in d) { filtros.gratis = !filtros.gratis; pintar(); }
    else if ('limpiar' in d) { filtros.q = inputQ.value = ''; filtros.cats.clear(); filtros.niveles.clear(); filtros.gratis = false; pintar(); main.focus({ preventScroll: true }); }
    else if ('cerrar' in d) cerrarFicha();
    else if ('descarga' in d) { verDescarga = !verDescarga; pintar(); }
    else if ('imprimir' in d) print();
    else if (d.ruta) {
      ev.preventDefault();
      location.hash = '#/rutas';
      addEventListener('hashchange', () => $(`#r-${d.ruta}`)?.scrollIntoView(), { once: true });
    }
  });
  document.addEventListener('change', ev => {
    if (ev.target.id === 'orden') { filtros.orden = ev.target.value; pintar(); }
  });
  inputQ.addEventListener('input', () => {
    filtros.q = inputQ.value;
    if (vista !== 'catalogo') location.hash = '#/'; else pintar();
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === '/' && !ficha.open && !ev.ctrlKey && !ev.metaKey && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      ev.preventDefault(); inputQ.focus(); inputQ.select();
    }
  });
  ficha.addEventListener('cancel', ev => { ev.preventDefault(); cerrarFicha(); });
  // Cambios hechos en otra pestaña.
  addEventListener('storage', ev => { if (ev.key === CLAVE) { guardado = leer(); pintar(); } });
  addEventListener('hashchange', enrutar);
  enrutar();
})();
