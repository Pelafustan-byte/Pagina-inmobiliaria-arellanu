{
const S = window.SITIO || {};
const PROPS = (window.PROPIEDADES || []).slice();
const TIPOS = { casa: "Casa", departamento: "Departamento", sitio: "Sitio", parcela: "Parcela", local: "Local comercial", cabana: "Cabaña" };
const ESTADOS = { reservada: "Reservada", vendida: "Vendida", arrendada: "Arrendada" };
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pend = v => !v || String(v).trim().toUpperCase() === "PENDIENTE";
const miles = n => Number(n || 0).toLocaleString("es-CL");
const enArtifact = /claude/.test(location.hostname);

const ico = {
  dorm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.5a1.5 1.5 0 1 0 0-.01"/></svg>',
  bano: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/></svg>',
  m2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4zM4 9h5V4M15 20v-5h5"/></svg>',
  auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v2M17 19v2"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/></svg>',
  cor: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>'
};

function precio(p) {
  const base = p.moneda === "UF" ? "UF " + miles(p.precio) : "$" + miles(p.precio);
  return esc(base) + (p.operacion === "arriendo" ? " <small>al mes</small>" : "");
}
function superficie(p) { return p.m2Construidos || p.m2Terreno || 0; }
function wa(texto) {
  if (pend(S.whatsapp)) return null;
  return "https://wa.me/" + String(S.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(texto);
}
function foto(p, i) {
  const f = (p.fotos || [])[i];
  return f ? `<img src="${esc(f)}" alt="${esc(p.titulo)}, foto ${i + 1}" loading="lazy">` : window.ilustrar(p.tipo, i);
}
function nFotos(p) { return (p.fotos && p.fotos.length) || 3; }
function datos(p) {
  const d = [];
  if (p.dormitorios) d.push(`<span>${ico.dorm}${esc(p.dormitorios)} dorm.</span>`);
  if (p.banos) d.push(`<span>${ico.bano}${esc(p.banos)} baño${p.banos > 1 ? "s" : ""}</span>`);
  if (p.m2Construidos) d.push(`<span>${ico.m2}${miles(p.m2Construidos)} m² const.</span>`);
  if (p.m2Terreno) d.push(`<span>${ico.m2}${miles(p.m2Terreno)} m² terreno</span>`);
  return d.join("");
}

/* ---------- datos del corredor ---------- */
document.querySelectorAll(".js-nombre").forEach(e => e.textContent = S.nombre || "");
$(".js-lema").textContent = S.lema || "";
$(".js-corredor").textContent = S.corredor || S.nombre || "";
$(".js-presentacion").textContent = S.presentacion || "";
$("#anio").textContent = new Date().getFullYear();
if (S.nombre) document.title = S.nombre;
if (!S.ejemplos) $(".js-aviso-ejemplos").hidden = true;
document.querySelectorAll(".js-dato").forEach(dd => {
  const k = dd.dataset.k, v = S[k];
  if (pend(v)) { dd.innerHTML = '<span class="pendiente">Por completar</span>'; return; }
  if (k === "whatsapp") dd.innerHTML = `<a href="${esc(wa("Hola, vi su página de propiedades."))}">+${esc(String(v).replace(/\D/g, ""))}</a>`;
  else if (k === "telefono") dd.innerHTML = `<a href="tel:${esc(String(v).replace(/[^\d+]/g, ""))}">${esc(v)}</a>`;
  else if (k === "email") dd.innerHTML = `<a href="mailto:${esc(v)}">${esc(v)}</a>`;
  else dd.textContent = v;
});
const waCab = wa("Hola, vi su página de propiedades y quisiera más información.");
if (waCab) $(".js-wa").href = waCab;

/* ---------- favoritos ---------- */
let favs = [];
try { favs = JSON.parse(localStorage.getItem("ap-favs") || "[]"); } catch (e) { favs = []; }
const guardarFavs = () => { try { localStorage.setItem("ap-favs", JSON.stringify(favs)); } catch (e) {} };

/* ---------- filtros ---------- */
const f = { tipo: "", op: "", comuna: "", max: "", moneda: "UF", dorm: 0, fav: false, texto: "", orden: "recientes" };
const comunas = [...new Set(PROPS.map(p => p.comuna))].sort((a, b) => a.localeCompare(b, "es"));
const tiposUsados = Object.keys(TIPOS).filter(t => PROPS.some(p => p.tipo === t));
const opciones = (arr, lbl) => arr.map(v => `<option value="${esc(v)}">${esc(lbl ? lbl[v] : v)}</option>`).join("");
$("#b-tipo").insertAdjacentHTML("beforeend", opciones(tiposUsados, TIPOS));
$("#b-comuna").insertAdjacentHTML("beforeend", opciones(comunas));
$("#f-comuna").insertAdjacentHTML("beforeend", opciones(comunas));
$("#v-tipo").innerHTML = opciones(Object.keys(TIPOS), TIPOS);

const disponibles = PROPS.filter(p => !p.estado || p.estado === "disponible");
$("#cifras").innerHTML = [
  [disponibles.length, "disponibles"],
  [disponibles.filter(p => p.operacion === "venta").length, "en venta"],
  [disponibles.filter(p => p.operacion === "arriendo").length, "en arriendo"],
  [comunas.length, comunas.length === 1 ? "comuna" : "comunas"]
].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join("");

function chips() {
  const lista = [["", "Todas"], ...tiposUsados.map(t => [t, TIPOS[t]])];
  $("#chips-tipo").innerHTML = lista.map(([t, n]) => {
    const c = t ? PROPS.filter(p => p.tipo === t).length : PROPS.length;
    return `<button class="chip" type="button" data-t="${esc(t)}" aria-pressed="${f.tipo === t}">${esc(n)}<small>${c}</small></button>`;
  }).join("");
}
$("#chips-tipo").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  f.tipo = b.dataset.t; $("#b-tipo").value = f.tipo; pintar();
});

function filtrar() {
  const q = f.texto.trim().toLowerCase();
  let r = PROPS.filter(p =>
    (!f.tipo || p.tipo === f.tipo) &&
    (!f.op || p.operacion === f.op) &&
    (!f.comuna || p.comuna === f.comuna) &&
    (!f.max || (p.moneda === f.moneda && p.precio <= Number(f.max))) &&
    ((p.dormitorios || 0) >= f.dorm) &&
    (!f.fav || favs.includes(p.id)) &&
    (!q || [p.titulo, p.descripcion, p.sector, p.comuna, TIPOS[p.tipo], ...(p.caracteristicas || [])].join(" ").toLowerCase().includes(q))
  );
  const peso = p => (p.estado && p.estado !== "disponible" ? 1 : 0);
  const mon = p => (p.moneda === "UF" ? 0 : 1);
  const ord = {
    recientes: (a, b) => (b.destacada ? 1 : 0) - (a.destacada ? 1 : 0) || String(b.fecha).localeCompare(String(a.fecha)),
    "precio-asc": (a, b) => mon(a) - mon(b) || a.precio - b.precio,
    "precio-desc": (a, b) => mon(a) - mon(b) || b.precio - a.precio,
    m2: (a, b) => superficie(b) - superficie(a)
  }[f.orden];
  return r.sort((a, b) => peso(a) - peso(b) || ord(a, b));
}

function tarjeta(p) {
  const est = ESTADOS[p.estado];
  const fav = favs.includes(p.id);
  return `<article class="tarjeta">
    <a class="cubre" href="#prop-${esc(p.id)}" aria-label="Ver ${esc(p.titulo)}"></a>
    <div class="foto">${foto(p, 0)}
      <div class="sellos"><span class="sello op">${p.operacion === "venta" ? "Venta" : "Arriendo"}</span><span class="sello">${esc(TIPOS[p.tipo] || p.tipo)}</span>${est ? `<span class="sello est">${est}</span>` : ""}</div>
      <button class="fav" type="button" data-fav="${esc(p.id)}" aria-pressed="${fav}" aria-label="Guardar en favoritas">${ico.cor}</button>
    </div>
    <div class="cuerpo">
      <div class="precio">${precio(p)}</div>
      <h3>${esc(p.titulo)}</h3>
      <div class="lugar">${esc(p.sector ? p.sector + ", " : "")}${esc(p.comuna)}</div>
      <div class="datos">${datos(p)}</div>
    </div>
  </article>`;
}

function pintar() {
  chips();
  const r = filtrar();
  $("#conteo").textContent = r.length === 1 ? "1 propiedad" : r.length + " propiedades";
  $("#grilla").innerHTML = r.length ? r.map(tarjeta).join("") :
    `<div class="vacio"><h3>No hay propiedades con esos filtros</h3><p>Pruebe quitando alguno, o escríbanos y le avisamos cuando aparezca algo así.</p><button class="btn" type="button" id="vacio-limpiar">Ver todas</button></div>`;
  $("#f-fav").setAttribute("aria-pressed", f.fav);
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-fav]"); if (!b) return;
  e.preventDefault();
  const id = b.dataset.fav;
  favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
  guardarFavs();
  document.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach(x => x.setAttribute("aria-pressed", favs.includes(id)));
  if (f.fav) pintar();
});
document.addEventListener("click", e => { if (e.target.id === "vacio-limpiar") limpiar(); });

const enlazar = (sel, k, ev = "change", fn = v => v) => $(sel).addEventListener(ev, e => { f[k] = fn(e.target.value); pintar(); });
enlazar("#f-op", "op"); enlazar("#f-comuna", "comuna"); enlazar("#f-max", "max", "input");
enlazar("#f-moneda", "moneda"); enlazar("#f-dorm", "dorm", "change", Number); enlazar("#f-orden", "orden");
$("#f-fav").addEventListener("click", () => { f.fav = !f.fav; pintar(); });
function limpiar() {
  Object.assign(f, { tipo: "", op: "", comuna: "", max: "", dorm: 0, fav: false, texto: "" });
  ["#f-op", "#f-comuna", "#f-max", "#b-op", "#b-tipo", "#b-comuna", "#b-texto"].forEach(s => $(s).value = "");
  $("#f-dorm").value = "0";
  pintar();
}
$("#f-limpiar").addEventListener("click", limpiar);

$("#buscador").addEventListener("submit", e => {
  e.preventDefault();
  f.op = $("#b-op").value; f.tipo = $("#b-tipo").value; f.comuna = $("#b-comuna").value; f.texto = $("#b-texto").value;
  $("#f-op").value = f.op; $("#f-comuna").value = f.comuna;
  pintar();
  $("#propiedades").scrollIntoView();
});

/* ---------- formulario vender ---------- */
$("#form-vender").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const texto = `Hola, quiero ${v("#v-op")} mi propiedad.\nNombre: ${v("#v-nombre")}\nTeléfono: ${v("#v-fono")}\nTipo: ${TIPOS[v("#v-tipo")]}\nComuna o sector: ${v("#v-comuna") || "-"}\n${v("#v-msg")}`;
  const link = wa(texto), res = $("#v-res");
  res.hidden = false;
  res.innerHTML = (link
    ? `<p>Su mensaje está listo. Tóquelo para enviarlo por WhatsApp.</p><p><a class="btn wa" href="${esc(link)}" target="_blank" rel="noopener">${ico.wa}Enviar por WhatsApp</a></p>`
    : `<p>El número de WhatsApp aún no está configurado. Puede copiar su mensaje y enviarlo por otro medio.</p>`)
    + `<p><button class="btn sec" type="button" id="v-copiar">Copiar mensaje</button> <span class="copiado" id="v-copiado"></span></p>`;
  $("#v-copiar").onclick = async () => {
    try { await navigator.clipboard.writeText(texto); $("#v-copiado").textContent = "Copiado"; }
    catch (err) { $("#v-copiado").textContent = "No se pudo copiar desde aquí"; }
  };
});

/* ---------- ficha de propiedad ---------- */
const ficha = $("#ficha");
let idx = 0;

function abrir(id) {
  const p = PROPS.find(x => x.id === id);
  if (!p) { cerrar(); return; }
  const n = nFotos(p), est = ESTADOS[p.estado];
  const msj = `Hola, me interesa la propiedad "${p.titulo}" (código ${p.id}) que vi en su página.`;
  const link = wa(msj);
  const q = encodeURIComponent(p.mapa || p.comuna + ", Maule, Chile");
  const parecidas = PROPS.filter(x => x.id !== p.id && (x.tipo === p.tipo || x.comuna === p.comuna)).slice(0, 3);
  const specs = [
    [p.m2Terreno, "m² de terreno"], [p.m2Construidos, "m² construidos"], [p.dormitorios, "dormitorios"],
    [p.banos, "baños"], [p.estacionamientos, "estacionamientos"]
  ].filter(s => s[0]).map(([v, t]) => `<div><b>${miles(v)}</b><span>${t}</span></div>`).join("");

  ficha.innerHTML = `
    <div class="ficha-top"><div class="cont">
      <a class="btn sec" href="#propiedades">← Volver</a>
      <strong class="lugar">Código ${esc(p.id)}</strong>
    </div></div>
    <div class="cont" style="padding-top:20px">
      <div class="galeria">
        <div class="pista" id="pista" tabindex="0" aria-label="Fotos">${Array.from({ length: n }, (_, i) => `<div>${foto(p, i)}</div>`).join("")}</div>
        <button class="flecha ant" type="button" aria-label="Foto anterior">‹</button>
        <button class="flecha sig" type="button" aria-label="Foto siguiente">›</button>
        <span class="contador" id="contador">1 / ${n}</span>
        ${(p.fotos || []).length ? "" : '<span class="nota-foto">Ilustración: fotos reales pendientes</span>'}
      </div>
      <div class="miniaturas" id="minis">${Array.from({ length: n }, (_, i) => `<button type="button" data-i="${i}" aria-label="Foto ${i + 1}" aria-current="${i === 0}">${foto(p, i)}</button>`).join("")}</div>
      <div class="ficha-cuerpo">
        <div>
          <div class="sellos" style="position:static;margin-bottom:10px"><span class="sello op">${p.operacion === "venta" ? "Venta" : "Arriendo"}</span><span class="sello" style="background:var(--panel);color:var(--ink)">${esc(TIPOS[p.tipo] || p.tipo)}</span>${est ? `<span class="sello est">${est}</span>` : ""}</div>
          <h1 id="ficha-titulo" style="font-size:clamp(30px,4vw,44px)">${esc(p.titulo)}</h1>
          <div class="lugar">${esc(p.sector ? p.sector + ", " : "")}${esc(p.comuna)}</div>
          <div class="precio" style="margin-top:10px">${precio(p)}</div>
          ${specs ? `<div class="specs">${specs}</div>` : ""}
          <h3>Descripción</h3>
          <p>${esc(p.descripcion)}</p>
          ${(p.caracteristicas || []).length ? `<h3>Características</h3><ul class="carac">${p.caracteristicas.map(c => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
          <h3 style="margin-top:24px">Ubicación</h3>
          <div class="mapa">
            ${enArtifact ? "" : `<iframe title="Mapa" loading="lazy" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`}
            <p>Ubicación aproximada: ${esc(p.sector ? p.sector + ", " : "")}${esc(p.comuna)}. La dirección exacta se entrega al coordinar la visita. <a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Abrir en Google Maps</a></p>
          </div>
        </div>
        <aside class="lateral">
          <div class="contacto">
            <h3>¿Le interesa esta propiedad?</h3>
            <p style="margin:0;color:#cfe3e2">Escríbale a ${esc(S.corredor || S.nombre)} y coordine una visita.</p>
            ${link ? `<a class="btn wa" href="${esc(link)}" target="_blank" rel="noopener">${ico.wa}Consultar por WhatsApp</a>` : `<span class="pendiente">Número de WhatsApp por completar</span>`}
            ${pend(S.telefono) ? "" : `<a class="btn sec" href="tel:${esc(String(S.telefono).replace(/[^\d+]/g, ""))}">Llamar al ${esc(S.telefono)}</a>`}
            <button class="btn sec" type="button" id="compartir">Copiar enlace de la ficha</button>
            <p class="copiado" id="copiado"></p>
          </div>
          <button class="btn sec" type="button" data-fav="${esc(p.id)}" aria-pressed="${favs.includes(p.id)}">Guardar en favoritas</button>
        </aside>
      </div>
      ${parecidas.length ? `<h2>También le puede interesar</h2><div class="grilla" style="padding-bottom:60px">${parecidas.map(tarjeta).join("")}</div>` : ""}
    </div>`;

  ficha.classList.add("abierta");
  document.body.classList.add("con-ficha");
  ficha.scrollTop = 0;
  idx = 0;
  const pista = $("#pista");
  const ir = i => { idx = (i + n) % n; pista.scrollTo({ left: idx * pista.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  ficha.querySelector(".ant").onclick = () => ir(idx - 1);
  ficha.querySelector(".sig").onclick = () => ir(idx + 1);
  $("#minis").onclick = e => { const b = e.target.closest("button"); if (b) ir(Number(b.dataset.i)); };
  pista.addEventListener("scroll", () => {
    const i = Math.round(pista.scrollLeft / pista.clientWidth);
    $("#contador").textContent = `${i + 1} / ${n}`;
    $("#minis").querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-current", j === i));
    idx = i;
  }, { passive: true });
  pista.addEventListener("keydown", e => { if (e.key === "ArrowLeft") ir(idx - 1); if (e.key === "ArrowRight") ir(idx + 1); });
  $("#compartir").onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); $("#copiado").textContent = "Enlace copiado"; }
    catch (err) { $("#copiado").textContent = "Copie la dirección desde la barra del navegador"; }
  };
  document.title = p.titulo + " · " + (S.nombre || "");
}

function cerrar() {
  if (!ficha.classList.contains("abierta")) return;
  ficha.classList.remove("abierta");
  ficha.innerHTML = "";
  document.body.classList.remove("con-ficha");
  document.title = S.nombre || document.title;
}

function ruta() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith("prop-")) abrir(h.slice(5)); else cerrar();
}
window.addEventListener("hashchange", ruta);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && ficha.classList.contains("abierta")) location.hash = "propiedades";
});

pintar();
ruta();
}
