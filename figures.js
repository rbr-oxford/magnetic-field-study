// Every diagram on the site. B is blue, force is red, current and geometry are ink.
const FIG = {};
{
  const svg = (w, h, label, body) =>
    `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const line = (x1, y1, x2, y2, c = 'k', head = false) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"${head ? ` marker-end="url(#a-${c[0]})"` : ''}/>`;
  const arrow = (x1, y1, x2, y2, c = 'k') => line(x1, y1, x2, y2, c, true);
  const text = (x, y, s, c = 'k', anchor = 'middle') =>
    `<text x="${x}" y="${y}" class="t${c}" text-anchor="${anchor}">${s}</text>`;
  const path = (d, c = 'k', head = false) => `<path d="${d}" class="${c}"${head ? ` marker-end="url(#a-${c[0]})"` : ''}/>`;
  const out = (x, y, c = 'k', r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c} paper"/><circle cx="${x}" cy="${y}" r="2.6" class="${c}fill"/>`;
  const into = (x, y, c = 'k', r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c} paper"/>${line(x - r * .6, y - r * .6, x + r * .6, y + r * .6, c)}${line(x - r * .6, y + r * .6, x + r * .6, y - r * .6, c)}`;
  const cross = (x, y) => `${line(x - 4, y - 4, x + 4, y + 4, 'b thin')}${line(x - 4, y + 4, x + 4, y - 4, 'b thin')}`;
  const crosses = (x0, y0, x1, y1, d) => {
    let s = '';
    for (let x = x0; x <= x1; x += d) for (let y = y0; y <= y1; y += d) s += cross(x, y);
    return s;
  };

  FIG.flux = svg(420, 220, 'A flat surface of area A in a uniform field B. The angle theta is measured between B and the normal to the surface.',
    [45, 85, 125, 165].map(y => arrow(20, y, 400, y, 'b thin')).join('') +
    `<path d="M175 40 L235 65 L205 190 L145 165 Z" class="k tint"/>` +
    arrow(190, 115, 300, 141.5, 'k') + line(190, 115, 300, 115, 'k dash') +
    text(318, 152, 'normal') + text(312, 131, 'θ') + text(405, 40, 'B', 'b') + text(172, 160, 'A'));

  FIG.lines = svg(460, 230, 'Left: concentric circular field lines around a straight wire carrying current out of the page, anticlockwise. Right: field lines of a solenoid, straight and parallel inside.',
    [28, 50, 80].map(r => `<circle cx="100" cy="110" r="${r}" class="b"/>` + arrow(100 + 3, 110 - r, 100 - 3, 110 - r, 'b')).join('') + out(100, 110) +
    text(100, 218, 'Wire, current out of page') +
    [0, 1, 2, 3, 4, 5].map(i => out(245 + i * 32, 70, 'k', 7) + into(245 + i * 32, 150, 'k', 7)).join('') +
    [92, 110, 128].map(y => arrow(222, y, 425, y, 'b')).join('') +
    path('M222 92 C190 80 190 30 325 30 C460 30 460 80 425 92', 'b') + path('M222 128 C190 140 190 190 325 190 C460 190 460 140 425 128', 'b') +
    arrow(328, 30, 322, 30, 'b') + arrow(328, 190, 322, 190, 'b') +
    text(208, 114, 'S') + text(440, 114, 'N') + text(325, 218, 'Long solenoid, cut in half'));

  FIG.oersted = svg(420, 230, 'A vertical wire carrying current upward. Field lines are horizontal circles, anticlockwise seen from above.',
    line(210, 215, 210, 128, 'k thick') + [1, 1.75, 2.6].map(s => `<ellipse cx="210" cy="118" rx="${42 * s}" ry="${15 * s}" class="b"/>` + arrow(206, 118 + 15 * s, 215, 118 + 15 * s, 'b')).join('') +
    arrow(210, 104, 210, 18, 'k thick') + text(228, 34, 'I', 'k', 'start') + text(335, 112, 'B', 'b') +
    text(330, 190, 'Thumb: current', 'k', 'middle') + text(330, 208, 'Fingers: field', 'k', 'middle'));

  FIG.lorentz = svg(420, 240, 'Field into the page. A positive charge moving right feels a force upward and curves anticlockwise.',
    crosses(30, 25, 400, 205, 36) + path('M210 175 A70 70 0 0 0 280 105', 'k dash') +
    `<circle cx="210" cy="175" r="10" class="k paper"/>` + text(210, 180, '+') +
    arrow(222, 175, 318, 175, 'k') + arrow(210, 163, 210, 85, 'r') + text(330, 180, 'v') + text(194, 100, 'F', 'r') + text(60, 232, 'B into page', 'b'));

  FIG.conductor = svg(420, 200, 'A horizontal wire carrying current to the right in a field into the page is pushed upward.',
    crosses(40, 25, 400, 180, 36) + line(50, 115, 370, 115, 'k thick') + arrow(300, 115, 345, 115, 'k thick') + text(385, 120, 'I') +
    arrow(210, 108, 210, 35, 'r') + text(228, 48, 'F', 'r') + arrow(60, 145, 58, 145, 'k') + arrow(360, 145, 362, 145, 'k') + line(60, 145, 360, 145, 'k') + text(210, 164, 'length l') + text(66, 196, 'B into page', 'b'));

  FIG.coil = svg(420, 250, 'End view of a rectangular coil whose plane makes angle alpha with the field. Equal and opposite forces on the two long sides form a couple with arm b cos alpha.',
    [30, 80, 180, 225].map(y => arrow(20, y, 400, y, 'b thin')).join('') + text(405, 24, 'B', 'b') +
    line(123.4, 180, 296.6, 80, 'k thick') + line(210, 130, 330, 130, 'k dash') + path('M262 130 A52 52 0 0 0 255 104', 'k') + text(280, 121, 'α') +
    arrow(296.6, 70, 296.6, 12, 'r') + arrow(123.4, 190, 123.4, 242, 'r') + out(296.6, 80) + into(123.4, 180) +
    text(310, 60, 'F = BIl', 'r', 'start') + text(110, 208, 'F = BIl', 'r', 'end') +
    line(123.4, 205, 296.6, 205, 'k') + line(123.4, 200, 123.4, 210, 'k') + line(296.6, 90, 296.6, 210, 'k dash') + text(214, 222, 'b cos α') + text(186, 128, 'b'));

  FIG.galvanometer = svg(420, 240, 'Plan of a moving coil galvanometer. Concave poles and a soft iron core give a radial field, so the plane of the coil is always along the field.',
    `<path d="M20 40 H130 A112 112 0 0 0 130 200 H20 Z" class="north"/><path d="M400 40 H290 A112 112 0 0 1 290 200 H400 Z" class="south"/>` +
    `<circle cx="210" cy="120" r="56" class="k tint"/>` +
    [-40, -20, 0, 20, 40].map(d => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return arrow(210 - 94 * c, 120 + 94 * s, 210 - 62 * c, 120 + 62 * s, 'b') + arrow(210 + 60 * c, 120 - 60 * s, 210 + 90 * c, 120 - 90 * s, 'b'); }).join('') +
    line(146, 137, 274, 103, 'k thick') + into(146, 137, 'k', 7) + out(274, 103, 'k', 7) +
    `<text x="60" y="128" class="pole">N</text><text x="360" y="128" class="pole">S</text>` + text(210, 160, 'soft iron') + text(222, 94, 'coil') + text(210, 228, 'Concave poles + iron core = radial field'));

  FIG.hall = svg(440, 250, 'Metal slab with conventional current to the right and field into the page. Electrons drift left, are pushed to the top face, and leave the bottom face positive.',
    `<rect x="70" y="65" width="290" height="110" class="k tint"/>` + crosses(100, 95, 340, 160, 40) +
    [90, 130, 170, 210, 250, 290, 330].map(x => text(x, 60, '−') + text(x, 192, '+')).join('') +
    arrow(8, 120, 62, 120, 'k thick') + text(30, 108, 'I') + arrow(366, 120, 416, 120, 'k thick') +
    `<circle cx="230" cy="122" r="10" class="k paper"/>` + text(230, 127, '−') + arrow(218, 122, 165, 122, 'k') + text(160, 142, 'v<tspan dy="4" font-size="11">d</tspan>') +
    arrow(230, 110, 230, 74, 'r') + text(248, 90, 'Bev<tspan dy="4" font-size="11">d</tspan>', 'r', 'start') + arrow(230, 134, 230, 168, 'r') + text(248, 163, 'eE', 'r', 'start') +
    line(390, 65, 390, 175, 'k') + text(402, 165, 'd', 'k', 'start') + text(215, 222, 'Thickness t is measured into the page, along B') + text(75, 242, 'B into page', 'b', 'start') + text(360, 242, 'Hall voltage: top to bottom', 'k', 'end'));

  FIG.element = svg(420, 220, 'A current element I dl on a wire, with the point P at distance r. Theta is the angle between dl and r.',
    path('M50 200 C90 150 90 90 130 30', 'k') + arrow(92, 118, 108, 76, 'k thick') + line(97, 104, 300, 140, 'k dash') +
    `<circle cx="300" cy="140" r="4" class="kfill"/>` + text(316, 145, 'P') + text(205, 113, 'r') + text(76, 98, 'dl') + path('M106 81 A26 26 0 0 1 123 108', 'k') + text(137, 90, 'θ') + text(62, 196, 'I') + arrow(66, 176, 74, 160, 'k') + into(300, 175, 'b') + text(316, 180, 'dB into page', 'b', 'start').replace('x="316"', 'x="314"'));

  FIG.centre = svg(420, 220, 'A circular coil with anticlockwise current. Every element is at right angles to the radius, and the field at the centre comes out of the page.',
    `<circle cx="210" cy="108" r="82" class="k thick"/>` + arrow(213, 26, 206, 26, 'k thick') + text(210, 16, 'I') + line(210, 108, 268, 50, 'k') + text(232, 74, 'r') + arrow(268, 50, 252, 38, 'k thick') + text(278, 38, 'dl') + out(210, 108, 'b') + text(210, 137, 'B out of page', 'b') + text(210, 212, 'Anticlockwise current: field towards you'));

  FIG.axis = svg(460, 230, 'Coil of radius a seen edge on. At P on the axis, components of dB along the axis add; components across it cancel.',
    line(20, 120, 440, 120, 'k dash') + `<ellipse cx="90" cy="120" rx="16" ry="80" class="k thick"/>` + line(90, 120, 90, 40, 'k') + text(120, 100, 'a') +
    line(90, 40, 290, 120, 'k') + text(196, 72, 'r') + text(190, 137, 'x') + text(90, 222, 'O is the centre') + `<circle cx="290" cy="120" r="4" class="kfill"/>` + text(290, 140, 'P') +
    path('M250 120 A40 40 0 0 1 253 105', 'k') + text(238, 114, 'φ') + arrow(290, 120, 320, 45, 'b') + text(334, 48, 'dB', 'b', 'start') +
    arrow(290, 120, 325, 120, 'b') + text(334, 137, 'dB sin φ (adds)', 'b', 'start') + arrow(290, 120, 290, 48, 'b thin') + text(282, 42, 'dB cos φ (cancels)', 'b', 'end').replace('y="42"', 'y="30"'));

  {
    let d = '';
    for (let i = -100; i <= 100; i++) { const x = i / 25; d += (i === -100 ? 'M' : 'L') + (230 + x * 48).toFixed(1) + ' ' + (175 - 140 / Math.pow(1 + x * x, 1.5)).toFixed(1); }
    FIG.axisGraph = svg(460, 215, 'Graph of field against distance along the axis: greatest at the centre and falling symmetrically on both sides.',
      arrow(20, 175, 445, 175, 'k') + arrow(230, 175, 230, 14, 'k') + path(d, 'b thick') + text(246, 22, 'B', 'b') + text(438, 194, 'x') + text(230, 194, 'O') + text(300, 45, 'B = μ₀NI / 2a', 'b', 'start').replace('x="300"', 'x="262"') + line(278, 175, 278, 125.5, 'k dash') + text(278, 194, 'a') + line(182, 175, 182, 125.5, 'k dash') + text(182, 194, '−a'));
  }

  FIG.straight = svg(420, 240, 'Straight wire with point P at perpendicular distance a. The angle phi is measured from the perpendicular to the line joining P to the element.',
    line(110, 225, 110, 15, 'k thick') + arrow(110, 40, 110, 16, 'k thick') + text(94, 28, 'I') + line(110, 130, 300, 130, 'k') + line(110, 60, 300, 130, 'k dash') +
    line(110, 70, 110, 50, 'r thick') + text(92, 65, 'dl') + `<circle cx="300" cy="130" r="4" class="kfill"/>` + text(318, 135, 'P') + text(200, 148, 'a') + text(214, 88, 'r') + text(94, 100, 'l') + text(96, 135, 'O') +
    path('M250 130 A50 50 0 0 1 253 113', 'k') + text(238, 125, 'φ') + path('M128 67 A20 20 0 0 1 110 81', 'k').replace('110 81', '110 80') + text(134, 84, '') + into(300, 165, 'b') + text(314, 170, 'B into page', 'b', 'start'));

  FIG.solenoidBS = svg(460, 210, 'Section of a solenoid. From P on the axis, beta one and beta two are the angles to the two ends.',
    Array.from({ length: 11 }, (_, i) => out(70 + i * 32, 45, 'k', 7) + into(70 + i * 32, 155, 'k', 7)).join('') + line(20, 100, 440, 100, 'k dash') +
    `<circle cx="200" cy="100" r="4" class="kfill"/>` + text(200, 120, 'P') + line(200, 100, 70, 52, 'k') + line(200, 100, 390, 52, 'k') +
    path('M172 100 A28 28 0 0 1 174 90', 'k') + text(155, 96, 'β₁') + path('M178 100 A22 22 0 0 1 221 95', 'r') + text(206, 72, 'β₂', 'r') + text(230, 192, 'Both angles are measured from the same direction along the axis'));

  FIG.ampSolenoid = svg(460, 210, 'Rectangular path a b c d with side ab inside the solenoid along the field and side cd outside.',
    Array.from({ length: 11 }, (_, i) => out(70 + i * 32, 80, 'k', 7) + into(70 + i * 32, 170, 'k', 7)).join('') + arrow(40, 112, 425, 112, 'b') + arrow(40, 140, 425, 140, 'b') + text(442, 130, 'B', 'b') +
    `<rect x="150" y="28" width="160" height="97" class="r"/>` + arrow(222, 125, 238, 125, 'r') + text(144, 134, 'a', 'r', 'end') + text(316, 134, 'b', 'r', 'start') + text(320, 32, 'c', 'r', 'start') + text(140, 32, 'd', 'r', 'end') + text(230, 20, 'length l', 'r') + text(230, 202, 'Only ab contributes to the line integral'));

  FIG.toroid = svg(420, 240, 'Toroid with an Amperian circle of radius r inside the windings. Field is zero outside and in the central hole.',
    `<circle cx="210" cy="115" r="100" class="k"/><circle cx="210" cy="115" r="56" class="k"/>` +
    Array.from({ length: 30 }, (_, i) => { const t = i * Math.PI / 15; return line(210 + 56 * Math.cos(t), 115 + 56 * Math.sin(t), 210 + 100 * Math.cos(t + .06), 115 + 100 * Math.sin(t + .06), 'k thin'); }).join('') +
    `<circle cx="210" cy="115" r="78" class="r"/>` + line(210, 115, 276, 156, 'r') + text(236, 124, 'r', 'r') + text(198, 108, 'B = 0') + text(350, 40, 'B = 0', 'k', 'start') + text(210, 234, 'Path links all N turns'));

  FIG.parallel = svg(440, 240, 'Two vertical wires with currents upward. The field of wire 1 at wire 2 is into the page and wire 2 is pulled towards wire 1.',
    [[60, 'In the same direction: attract', 1], [280, 'In opposite directions: repel', -1]].map(([x, cap, s]) =>
      line(x, 200, x, 20, 'k thick') + arrow(x, 60, x, 22, 'k thick') + line(x + 100, 200, x + 100, 20, 'k thick') + (s > 0 ? arrow(x + 100, 60, x + 100, 22, 'k thick') : arrow(x + 100, 160, x + 100, 198, 'k thick')) +
      text(x - 14, 40, 'I₁') + text(x + 116, 40, 'I₂') + (s > 0 ? arrow(x + 4, 110, x + 40, 110, 'r') + arrow(x + 96, 110, x + 60, 110, 'r') : arrow(x - 4, 110, x - 40, 110, 'r') + arrow(x + 104, 110, x + 140, 110, 'r')) + text(x + 50, 150, 'r') + arrow(x + 40, 146, x + 5, 146, 'k') + arrow(x + 60, 146, x + 95, 146, 'k') + text(x + 50, 228, cap.replace('In the same direction', 'Same direction').replace('In opposite directions', 'Opposite'))).join(''));

  FIG.moving = svg(420, 200, 'A positive charge moving right. Above its path the field is out of the page, below it is into the page.',
    `<circle cx="120" cy="100" r="12" class="k paper"/>` + text(120, 105, '+') + arrow(134, 100, 220, 100, 'k') + text(234, 105, 'v') + line(131, 94.5, 250, 35, 'k dash') + text(190, 55, 'r') + path('M160 100 A40 40 0 0 0 156 82', 'k') + text(174, 92, 'θ') + out(260, 32, 'b') + text(276, 37, 'B out of page', 'b', 'start') + into(260, 165, 'b') + text(276, 170, 'B into page', 'b', 'start'));

  FIG.yoke = svg(420, 220, 'Magnets on a steel yoke stand on a top pan balance. A clamped wire carries current between the poles.',
    `<path d="M120 60 H140 V140 H280 V60 H300 V160 H120 Z" class="k tint"/><rect x="140" y="65" width="30" height="55" class="north"/><rect x="250" y="65" width="30" height="55" class="south"/>` +
    `<text x="155" y="98" class="pole small">N</text><text x="265" y="98" class="pole small">S</text>` + out(210, 92) + text(210, 72, 'I') + arrow(210, 104, 210, 134, 'r') + text(225, 128, 'F', 'r') +
    `<rect x="90" y="160" width="240" height="14" class="k tint"/><rect x="110" y="174" width="200" height="34" class="k paper"/>` + text(210, 196, 'top-pan balance'));
}
