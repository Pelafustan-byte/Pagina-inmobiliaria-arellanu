/* Ilustraciones de reemplazo mientras no haya fotos reales. Devuelven un SVG como texto. */
(function () {
  const cielos = [
    ["#9fd3e6", "#e9f6fa", "#cfe4c8", "#9cc48f", "#6fa46a"],   // día
    ["#f4b98f", "#fde6d2", "#d9c3a8", "#b9a07c", "#8f7a58"],   // atardecer
    ["#b7c9e8", "#eef2fa", "#c9d9c2", "#8fb487", "#5f8f5c"]    // nublado claro
  ];

  function fondo(p, uid, mar) {
    return `
      <defs>
        <linearGradient id="c${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient>
        <linearGradient id="m${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9bb0"/><stop offset="1" stop-color="#2d6f82"/></linearGradient>
      </defs>
      <rect width="800" height="520" fill="url(#c${uid})"/>
      <circle cx="640" cy="110" r="46" fill="#fff6dc" opacity=".85"/>
      <path d="M0 300 C120 230 220 250 330 270 C440 290 520 220 640 230 C720 236 770 260 800 270 V520 H0Z" fill="${p[2]}" opacity=".7"/>
      ${mar ? `<rect y="300" width="800" height="60" fill="url(#m${uid})"/><path d="M0 318 H800" stroke="#cfe9f0" stroke-width="2" opacity=".6"/>` : ""}
      <path d="M0 360 C160 320 300 340 420 352 C560 366 680 330 800 340 V520 H0Z" fill="${p[3]}"/>
      <path d="M0 430 C200 410 420 420 800 405 V520 H0Z" fill="${p[4]}"/>`;
  }

  const arbol = (x, y, s, c) => `
    <ellipse cx="${x + 10 * s}" cy="${y + 4}" rx="${34 * s}" ry="${7 * s}" fill="#000" opacity=".12"/>
    <rect x="${x - 4 * s}" y="${y - 40 * s}" width="${8 * s}" height="${40 * s}" fill="#6b4a32"/>
    <circle cx="${x}" cy="${y - 62 * s}" r="${34 * s}" fill="${c}"/>
    <path d="M${x} ${y - 96 * s} A${34 * s} ${34 * s} 0 0 1 ${x + 34 * s} ${y - 62 * s} A${34 * s} ${34 * s} 0 0 1 ${x} ${y - 28 * s}Z" fill="#000" opacity=".12"/>`;

  const reja = (x1, x2, y) => {
    let s = `<path d="M${x1} ${y - 22} H${x2} M${x1} ${y - 10} H${x2}" stroke="#8a6a4a" stroke-width="3"/>`;
    for (let x = x1; x <= x2; x += 28) s += `<rect x="${x - 3}" y="${y - 34}" width="6" height="36" fill="#7a5a3c"/>`;
    return s;
  };

  function casa(v) {
    const pared = ["#f3e6d3", "#eaded0", "#f1ece4"][v], techo = ["#b5452f", "#8d3a2b", "#5c4a3f"][v];
    return `
      <ellipse cx="420" cy="452" rx="230" ry="16" fill="#000" opacity=".14"/>
      <rect x="240" y="300" width="330" height="150" fill="${pared}"/>
      <rect x="470" y="300" width="100" height="150" fill="#000" opacity=".08"/>
      <path d="M220 304 L405 196 L590 304Z" fill="${techo}"/>
      <path d="M405 196 L590 304 H540Z" fill="#000" opacity=".15"/>
      <rect x="480" y="210" width="26" height="54" fill="#8a7a6c"/>
      <rect x="270" y="330" width="70" height="56" fill="#3d6f86"/><path d="M270 330 h70 v6 h-70z" fill="#fff" opacity=".5"/><path d="M305 330 v56 M270 358 h70" stroke="${pared}" stroke-width="4"/>
      <rect x="378" y="360" width="56" height="90" fill="#7a4a2e"/><circle cx="424" cy="408" r="4" fill="#e8c98a"/>
      <rect x="465" y="330" width="80" height="56" fill="#3d6f86"/><path d="M505 330 v56 M465 358 h80" stroke="${pared}" stroke-width="4"/>
      <rect x="370" y="448" width="72" height="8" fill="#b9a68f"/>
      ${arbol(150, 452, 1.15, "#4f8a4b")}${arbol(680, 446, .9, "#5e9a55")}
      ${reja(40, 210, 470)}${reja(610, 780, 470)}`;
  }

  function cabana(v) {
    return `
      <ellipse cx="400" cy="452" rx="190" ry="14" fill="#000" opacity=".14"/>
      <path d="M260 450 L400 220 L540 450Z" fill="#a8754a"/>
      <path d="M400 220 L540 450 H470Z" fill="#000" opacity=".16"/>
      <path d="M300 450 L400 286 L500 450Z" fill="#c99467"/>
      ${[300, 330, 360, 390, 420].map(y => `<path d="M${400 - (y - 286) * .61} ${y} H${400 + (y - 286) * .61}" stroke="#a8754a" stroke-width="2"/>`).join("")}
      <path d="M362 450 V370 Q400 340 438 370 V450Z" fill="#2f5d70"/><path d="M400 352 V450" stroke="#c99467" stroke-width="4"/>
      <rect x="220" y="440" width="360" height="16" fill="#8a5f3c"/>
      ${arbol(140, 452, .9, "#557f45")}${arbol(660, 448, 1.05, "#4a7a44")}`;
  }

  function departamento(v) {
    let win = "";
    for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++)
      win += `<rect x="${318 + c * 44}" y="${150 + r * 40}" width="28" height="24" fill="${(r + c + v) % 5 ? "#3d6f86" : "#f6d98c"}"/>`;
    return `
      <rect x="520" y="230" width="150" height="220" fill="#c9c3bb"/><rect x="620" y="230" width="50" height="220" fill="#000" opacity=".08"/>
      ${[0, 1, 2, 3].map(r => `<rect x="540" y="${250 + r * 46}" width="90" height="18" fill="#7f9aa6"/>`).join("")}
      <ellipse cx="400" cy="452" rx="150" ry="12" fill="#000" opacity=".14"/>
      <rect x="300" y="130" width="200" height="320" fill="#ece6dd"/>
      <rect x="440" y="130" width="60" height="320" fill="#000" opacity=".08"/>
      <rect x="292" y="122" width="216" height="12" fill="#8c7f72"/>
      ${win}
      <rect x="376" y="410" width="48" height="40" fill="#5a4636"/>
      ${arbol(220, 452, 1, "#4f8a4b")}${arbol(600, 456, .8, "#5e9a55")}`;
  }

  function sitio(v) {
    return `
      <path d="M90 470 L200 380 H640 L730 470Z" fill="#a7c98a"/>
      <path d="M90 470 L200 380 H260 L170 470Z" fill="#000" opacity=".06"/>
      ${reja(200, 640, 382)}
      <path d="M90 472 H730" stroke="#7a5a3c" stroke-width="5"/>
      <rect x="520" y="300" width="8" height="120" fill="#6b4a32"/>
      <rect x="470" y="290" width="120" height="64" rx="4" fill="#fffaf0"/>
      <rect x="470" y="290" width="120" height="16" rx="4" fill="#e2563a"/>
      <text x="530" y="336" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="700" font-size="20" fill="#1d3b40">SE VENDE</text>
      ${arbol(120, 420, 1.1, "#4f8a4b")}${arbol(700, 400, .8, "#5e9a55")}`;
  }

  function parcela(v) {
    const surcos = [0, 1, 2, 3, 4, 5].map(i => `<path d="M${-40 + i * 40} 520 C${200 + i * 30} 440 ${420 + i * 20} 410 ${820} ${400 + i * 12}" stroke="#000" stroke-width="10" opacity=".06" fill="none"/>`).join("");
    return `${surcos}
      ${arbol(180, 400, .8, "#3f7a40")}${arbol(250, 395, .7, "#4e8b47")}${arbol(560, 380, 1, "#3f7a40")}${arbol(640, 386, .75, "#4e8b47")}
      ${reja(0, 800, 500)}`;
  }

  function local(v) {
    const franjas = [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${250 + i * 40} 250 h40 l-6 44 h-40z" fill="${i % 2 ? "#fffaf0" : "#e2563a"}"/>`).join("");
    return `
      <ellipse cx="400" cy="452" rx="220" ry="12" fill="#000" opacity=".14"/>
      <rect x="230" y="170" width="340" height="280" fill="#efe7da"/>
      <rect x="500" y="170" width="70" height="280" fill="#000" opacity=".07"/>
      <rect x="270" y="190" width="260" height="46" fill="#1d3b40"/>
      <text x="400" y="221" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="700" font-size="22" fill="#fffaf0">LOCAL DISPONIBLE</text>
      ${franjas}
      <rect x="262" y="310" width="170" height="130" fill="#7fb0c2"/><path d="M262 310 l60 0 -80 130z" fill="#fff" opacity=".18"/>
      <rect x="454" y="320" width="76" height="130" fill="#5a4636"/>
      ${arbol(150, 452, 1, "#4f8a4b")}${arbol(660, 452, .9, "#5e9a55")}`;
  }

  const escenas = { casa, cabana, departamento, sitio, parcela, local };
  let n = 0;

  window.ilustrar = function (tipo, variante) {
    const v = (variante || 0) % 3, uid = "i" + (++n);
    const mar = tipo === "cabana" || (tipo === "sitio" && v === 1) || (tipo === "casa" && v === 2);
    const dib = (escenas[tipo] || casa)(v);
    const zoom = v === 2 ? `transform="translate(-80 -60) scale(1.2)"` : "";
    return `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración de ${tipo}"><g ${zoom}>${fondo(cielos[v], uid, mar)}${dib}</g></svg>`;
  };
})();
