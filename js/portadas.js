/* Portadas ilustradas: un dibujo SVG por libro, inspirado en su idea central.
   Clases: .l línea de tinta, .a línea de acento, .r relleno de tinta, .ra relleno de acento. */
(() => {
  const rango = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const linea = (pts, c = 'l') => `<polyline class="${c}" points="${pts}"/>`;
  const circ = (x, y, r, c = 'l') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const rect = (x, y, w, h, c = 'r') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const tray = (d, c = 'l') => `<path class="${c}" d="${d}"/>`;

  // Lienzo de 200 x 180.
  const motivos = {
    zona: () => rango(6, i => circ(100, 95, 82 - i * 13)) + circ(100, 95, 9, 'ra'),
    margen: () => tray('M20 45H180') + tray('M20 140H180', 'a') +
      rango(17, i => tray(`M${22 + i * 9.5} 135V50`)) + linea('20,60 50,52 75,85 100,118 122,134 150,90 180,58', 'a'),
    canal: () => tray('M10 130 190 40') + tray('M10 170 190 80') +
      linea('10,152 38,120 62,142 92,92 116,114 146,65 166,88 190,45', 'a'),
    velas: () => [[30, 60, 60, 0], [58, 85, 45, 0], [86, 112, 32, 0], [114, 92, 52, 1], [142, 62, 50, 1], [170, 38, 44, 1]]
      .map(([x, y, h, s]) => tray(`M${x} ${y - 18}V${y + h + 18}`, s ? 'a' : 'l') + rect(x - 8, y, 16, h, s ? 'ra' : 'r')).join(''),
    cinta: () => rango(4, i => tray(`M-5 ${50 + i * 26}C50 ${10 + i * 26} 120 ${100 + i * 26} 205 ${45 + i * 26}`)) +
      tray('M-5 63C50 23 120 113 205 58', 'a grueso'),
    triple: () => rango(3, i => rect(28 + i * 22, 30 + i * 26, 100, 68, i === 2 ? 'fondo a' : 'fondo l')) +
      linea('78,138 98,118 114,128 136,98 166,106', 'a'),
    barras: () => tray('M15 110H185') + [-18, -20, 46, -17, -20, 80, -19, 28, -20, 64]
      .map((v, i) => rect(18 + i * 17, v > 0 ? 110 - v : 110, 11, Math.abs(v), v > 0 ? 'ra' : 'r')).join(''),
    tendencia: () => [[150, 130], [138, 112], [120, 98], [126, 106], [112, 86], [94, 70], [100, 80], [84, 58], [66, 44], [52, 28]]
      .map(([b, t], i) => tray(`M${22 + i * 17} ${b + 12}V${t}m-6 ${b - t}h6m0 ${-(b - t) + 5}h6`, i === 3 || i === 6 ? 'l' : 'a')).join(''),
    escalera: () => tray('M12 165H48V135H84V105H120V75H156V45H192', 'a grueso') + rango(5, i => tray(`M${48 + i * 36} 165V${165 - i * 30}`)),
    puntos: () => rango(15, i => circ(40 + (i % 5) * 30, 60 + Math.floor(i / 5) * 34, 9, i === 12 ? 'ra' : i % 4 === 1 ? 'r' : 'l')),
    libro: () => rango(7, i => rect(30 + i * 4, 40 + i * 16, 140 - i * 8, 10, i === 6 ? 'ra' : 'r')) + tray('M20 160H180'),
    formula: () => circ(78, 95, 48) + circ(122, 95, 48) + tray('M100 52.300A48 48 0 0 1 100 137.700A48 48 0 0 1 100 52.300Z', 'ra'),
    moneda: () => circ(100, 95, 66) + circ(100, 95, 56) + rango(36, i => {
      const g = i * Math.PI / 18, c = Math.cos(g), s = Math.sin(g);
      return tray(`M${(100 + 58 * c).toFixed(1)} ${(95 + 58 * s).toFixed(1)}L${(100 + 64 * c).toFixed(1)} ${(95 + 64 * s).toFixed(1)}`);
    }) + tray('M86 66V124M86 68H106a13 13 0 0 1 0 26H86m22 0a14 14 0 0 1 0 28H86M94 58v10M106 58v10M94 122v10M106 122v10', 'a grueso'),
    bloques: () => rango(4, i => {
      const x = 14 + i * 46, y = 118 - i * 26, c = i === 3 ? 'a' : 'l';
      return tray(`M${x} ${y}l17-10 17 10v20l-17 10-17-10zm0 0l17 10 17-10m-17 10v20`, c) + (i < 3 ? tray(`M${x + 34} ${y + 6}l12-18`) : '');
    }),
    red: () => {
      const n = [[100, 92], [42, 52], [158, 46], [32, 122], [92, 152], [168, 130], [98, 34]];
      return [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 3], [2, 5], [1, 6], [6, 2], [3, 4], [4, 5]]
        .map(([p, q]) => tray(`M${n[p]}L${n[q]}`)).join('') + n.map((p, i) => circ(...p, i ? 7 : 14, i ? 'r' : 'ra')).join('');
    },
    ciclos: () => tray('M5 150C35 150 40 40 72 40S110 150 140 150') + tray('M40 150C75 150 82 62 112 62S150 150 180 150') +
      tray('M75 150C120 150 130 28 195 28', 'a grueso') + tray('M5 150H195'),
    burbuja: () => rango(5, i => circ(100, 160 - (20 + i * 12), 20 + i * 12)) + circ(100, 56, 6, 'ra'),
    cisne: () => rango(5, i => tray(`M20 ${128 + i * 9}H180`)) +
      tray('M52 124C60 98 92 90 122 100C108 78 100 48 124 38C140 32 150 44 144 54C132 48 126 60 136 78C150 104 142 124 118 124Z', 'negro') + tray('M144 50l14 7-15 3z', 'ra'),
    campana: () => tray('M10 150C70 150 72 35 100 35S130 150 190 150') + tray('M10 150H190') +
      rango(7, i => tray(`M${76 + i * 8} 150V${[100, 66, 42, 35, 42, 66, 100][i]}`)) + tray('M10 150C40 150 45 78 66 78S120 128 190 164', 'a grueso'),
    balanza: () => tray('M100 30V150M60 150H140') + tray('M30 62 170 46', 'a grueso') + tray('M30 62 12 108H48zM170 46 152 92H188z') +
      tray('M12 108a18 14 0 0 0 36 0z', 'r') + tray('M152 92a18 14 0 0 0 36 0z', 'ra'),
    columnas: () => tray('M20 62 100 22 180 62z', 'a') + rango(5, i => rect(30 + i * 32, 72, 14, 68, i === 2 ? 'ra' : 'r')) + tray('M18 146H182M10 156H190'),
    hitos: () => tray('M20 150C60 150 50 100 90 100S130 45 178 40') + circ(20, 150, 9, 'r') + circ(90, 100, 12, 'r') + circ(178, 40, 15, 'ra'),
    laberinto: () => tray('M100 95V80H115V110H85V65H130V125H70V50H145V140H55V35H160V155H40V20') + circ(100, 95, 6, 'ra'),
    bifurcacion: () => tray('M12 95H80') + tray('M80 95C120 95 120 40 188 40', 'a grueso') + tray('M80 95C120 95 120 150 188 150', 'l grueso') + circ(80, 95, 8, 'r'),
    pago: () => tray('M12 95H188M30 25V165') + tray('M30 125H105L185 35', 'a grueso') + tray('M30 50 90 125H185') + circ(135, 91, 6, 'ra'),
    soportes: () => tray('M10 50H190M10 130H190', 'a') + linea('10,100 35,130 62,72 88,128 116,52 140,92 162,51 190,20'),
    globo: () => circ(100, 95, 68) + rango(2, i => `<ellipse class="l" cx="100" cy="95" rx="${22 + i * 24}" ry="68"/>`) + tray('M100 27V163M41 61H159M41 129H159') + tray('M32 95H168', 'a grueso'),
    hoja: () => tray('M52 20H125L150 45V160H52z') + tray('M125 20V45H150z', 'ra') + rango(7, i => tray(`M66 ${62 + i * 13}H${i % 3 === 2 ? 110 : 136}`)),
    enredo: () => tray('M10 95C60 10 90 170 120 80S40 20 60 110S190 150 150 60S70 60 100 130S180 120 190 95') + tray('M10 110C70 160 50 40 105 60S150 160 190 80', 'a'),
    voces: () => rango(17, i => {
      const h = [12, 28, 52, 30, 70, 96, 54, 110, 76, 122, 60, 88, 40, 66, 34, 20, 10][i];
      return tray(`M${20 + i * 10} ${95 - h / 2}v${h}`, i === 9 ? 'a grueso' : 'l grueso');
    })
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  window.Portadas = {
    esc,
    // La portada es decorativa: el título y el autor siempre aparecen como texto al lado.
    html(libro) {
      const { tono, motivo } = libro.portada || {};
      if (libro.portadaUrl) return `<div class="portada"><img src="${esc(libro.portadaUrl)}" alt="" loading="lazy"></div>`;
      const largo = libro.titulo.length > 34 ? ' largo' : '';
      return `<div class="portada tono-${esc(tono || 'tinta')}${largo}" aria-hidden="true">
        <span class="p-titulo">${esc(libro.titulo)}</span>
        <svg viewBox="0 0 200 180">${(motivos[motivo] || motivos.canal)()}</svg>
        <span class="p-autor">${esc(libro.autor)}</span>
      </div>`;
    }
  };
})();
