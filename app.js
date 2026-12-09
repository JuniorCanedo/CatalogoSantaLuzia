/* Catálogo de Rodapés Santa Luzia — Tabela 104
   Todos os dados do catálogo ficam em PRODUCTS. Para atualizar preços,
   edite apenas esta lista. */

const PRODUCTS = [
  { code: "231140", desc: "LEV31 RODAPÉ BRANCO LISO", section: "LINHA LEV", height: 30, thick: 13, piece: 28.030564, meter: 11.679401666666667, img: "LEV31-RP-BR-web-sl.jpg" },
  { code: "21653", desc: "LEV51 RODAPÉ BRANCO LISO", section: "LINHA LEV", height: 50, thick: 8, piece: 34.972248798, meter: 14.5717703325, img: "LEV51-RP-BR-B-web-sl.jpg" },
  { code: "21655", desc: "LEV52 RODAPÉ BRANCO FRISADO", section: "LINHA LEV", height: 50, thick: 8, piece: 38.465834526, meter: 16.0274310525, img: "LEV52-RP-BR-B-web-sl.jpg" },
  { code: "21657", desc: "LEV71 RODAPÉ BRANCO LISO", section: "LINHA LEV", height: 70, thick: 13, piece: 44.220281778, meter: 18.4251174075, img: "LEV71-RP-BR-web-sl.jpg" },
  { code: "21659", desc: "LEV72 RODAPÉ BRANCO FRISADO", section: "LINHA LEV", height: 70, thick: 13, piece: 44.220281778, meter: 18.4251174075, img: "LEV72-RP-BR-web-sl.jpg" },
  { code: "21661", desc: "LEV101 RODAPÉ BRANCO LISO", section: "LINHA LEV", height: 100, thick: 13, piece: 66.038474664, meter: 27.51603111, img: "LEV101-RP-BR-web-sl.jpg" },
  { code: "21662", desc: "LEV102 RODAPÉ BRANCO FRISADO", section: "LINHA LEV", height: 100, thick: 13, piece: 66.038474664, meter: 27.51603111, img: "LEV102-RP-BR-web-sl.jpg" },
  { code: "21663", desc: "LEV151 RODAPÉ BRANCO LISO", section: "LINHA LEV", height: 150, thick: 13, piece: 100.31928462, meter: 41.799701925, img: "LEV151-RP-BR-web-sl.jpg" },
  { code: "21664", desc: "LEV152 RODAPÉ BRANCO FRISADO", section: "LINHA LEV", height: 150, thick: 13, piece: 100.31928462, meter: 41.799701925, img: "LEV152-RP-BR-web-sl.jpg" },
  { code: "231669", desc: "B76 RODAPÉ BRANCO 2,40 FRISADO", section: "COLEÇÃO BELLITAS RENOVA", height: 70, thick: 13, piece: 38.952, meter: 16.23, img: "B76-RP-BR-web-sl.jpg" },
  { code: "231668", desc: "B77 RODAPÉ BRANCO 2,40 LISO", section: "COLEÇÃO BELLITAS RENOVA", height: 70, thick: 13, piece: 38.952, meter: 16.23, img: "B77-RP-BR-web-sl.jpg" },
  { code: "231670", desc: "B106 RODAPÉ BRANCO 2,40 FRISADO", section: "COLEÇÃO BELLITAS RENOVA", height: 100, thick: 13, piece: 53.424, meter: 22.26, img: "B106-RP-BR-web-sl.jpg" },
  { code: "231671", desc: "B107 RODAPÉ BRANCO 2,40 LISO", section: "COLEÇÃO BELLITAS RENOVA", height: 100, thick: 13, piece: 53.424, meter: 22.26, img: "B107-RP-BR-web-sl.jpg" },
  { code: "231672", desc: "B156 RODAPÉ BRANCO 2,40 FRISADO", section: "COLEÇÃO BELLITAS RENOVA", height: 150, thick: 13, piece: 77.04, meter: 32.1, img: "B156-RP-BR-web-sl.jpg" },
  { code: "231673", desc: "B157 RODAPÉ BRANCO 2,40 LISO", section: "COLEÇÃO BELLITAS RENOVA", height: 150, thick: 13, piece: 77.04, meter: 32.1, img: "B157-RP-BR-web-sl.jpg" },
  { code: "231270", desc: "B74 RP/BR MASSA ESCURA 2,40 FRISADO", section: "COLEÇÃO BELLITAS FLEX (MASSA ESCURA)", height: 70, thick: 13, piece: 34.92, meter: 14.55, img: "B74-RP-BR-web-sl.jpg" },
  { code: "231271", desc: "B75 RP/BR MASSA ESCURA 2,40 LISO", section: "COLEÇÃO BELLITAS FLEX (MASSA ESCURA)", height: 70, thick: 13, piece: 34.92, meter: 14.55, img: "B75-RP-BR-web-sl.jpg" },
  { code: "231272", desc: "B104 RP/BR MASSA ESCURA 2,40 FRISADO", section: "COLEÇÃO BELLITAS FLEX (MASSA ESCURA)", height: 100, thick: 13, piece: 47.472, meter: 19.78, img: "B104-RP-BR-web-sl.jpg" },
  { code: "231273", desc: "B105 RP/BR MASSA ESCURA 2,40 LISO", section: "COLEÇÃO BELLITAS FLEX (MASSA ESCURA)", height: 100, thick: 13, piece: 47.472, meter: 19.78, img: "B105-RP-BR-web-sl.jpg" },
  { code: "231274", desc: "B154 RP/BR MASSA ESCURA 2,40 FRISADO", section: "COLEÇÃO BELLITAS FLEX (MASSA ESCURA)", height: 150, thick: 13, piece: 68.4, meter: 28.5, img: "B154-RP-BR-web-sl.jpg" },
  { code: "231275", desc: "B155 RP/BR MASSA ESCURA 2,40 LISO", section: "COLEÇÃO BELLITAS FLEX (MASSA ESCURA)", height: 150, thick: 13, piece: 68.4, meter: 28.5, img: "B155-RP-BR-web-sl.jpg" },
  { code: "231156", desc: "697 RODAPÉ BRANCO LISO", section: "COLEÇÃO ESSENCE", height: 50, thick: 10, piece: 28.992, meter: 12.08, img: "697-RP-BR-web-sl.jpg" },
  { code: "231157", desc: "698 RODAPÉ BRANCO LISO", section: "COLEÇÃO ESSENCE", height: 70, thick: 10, piece: 34.92, meter: 14.55, img: "698-RP-BR-web-sl.jpg" },
  { code: "231158", desc: "699 RODAPÉ BRANCO LISO", section: "COLEÇÃO ESSENCE", height: 100, thick: 10, piece: 47.472, meter: 19.78, img: "699-RP-BR-web-sl.jpg" },
];

const LINE_ORDER = ["LINHA LEV", "COLEÇÃO BELLITAS RENOVA", "COLEÇÃO BELLITAS FLEX (MASSA ESCURA)", "COLEÇÃO ESSENCE"];

const $ = (id) => document.getElementById(id);
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const cm = (mm) => (mm / 10).toLocaleString("pt-BR");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lineLabel = (s) => s.replace(/^COLEÇÃO\s+/i, "").replace(/^LINHA\s+/i, "Linha ").toLowerCase().replace(/(?<=^|[\s(])\p{L}/gu, (m) => m.toUpperCase()).replace("Lev", "LEV");
const finish = (p) => (/FRISADO/i.test(p.desc) ? "Frisado" : /LISO/i.test(p.desc) ? "Liso" : "");
const img = (p) => `./img/produtos/${encodeURIComponent(p.img)}`;

const state = { q: "", height: "", line: "", sort: "line", view: localStorage.getItem("sl-view") || "grid" };

/* ---------- setup ---------- */
const lines = [...new Set(PRODUCTS.map((p) => p.section))].sort((a, b) => LINE_ORDER.indexOf(a) - LINE_ORDER.indexOf(b));
const heights = [...new Set(PRODUCTS.map((p) => p.height))].sort((a, b) => a - b);

lines.forEach((l) => {
  const o = document.createElement("option");
  o.value = l;
  o.textContent = lineLabel(l);
  $("line").appendChild(o);
});

$("heightChips").innerHTML =
  `<span class="chips__label">Altura</span>` +
  [["", "Todas"], ...heights.map((h) => [String(h), `${cm(h)} cm`])]
    .map(([v, t]) => `<button type="button" class="chip" data-height="${v}" aria-pressed="${v === ""}">${t}</button>`)
    .join("");

$("statProducts").textContent = PRODUCTS.length;
$("statLines").textContent = lines.length;
$("statHeights").textContent = `${cm(heights[0])}–${cm(heights[heights.length - 1])} cm`;

/* ---------- render ---------- */
function filtered() {
  const q = state.q.toLowerCase().trim();
  const arr = PRODUCTS.filter(
    (p) =>
      (!q || [p.code, p.desc, p.section].join(" ").toLowerCase().includes(q)) &&
      (!state.height || String(p.height) === state.height) &&
      (!state.line || p.section === state.line)
  );
  const byLine = (a, b) => LINE_ORDER.indexOf(a.section) - LINE_ORDER.indexOf(b.section) || a.height - b.height || a.desc.localeCompare(b.desc);
  const sorters = {
    line: byLine,
    asc: (a, b) => a.piece - b.piece || byLine(a, b),
    desc: (a, b) => b.piece - a.piece || byLine(a, b),
    height: (a, b) => a.height - b.height || byLine(a, b),
  };
  return arr.sort(sorters[state.sort]);
}

function card(p) {
  const f = finish(p);
  return `<article class="card">
    <div class="card__photo">
      <img src="${img(p)}"
           alt="${esc(p.desc)}" loading="lazy" width="520" height="390" onerror="this.closest('.card__photo').classList.add('is-missing');this.remove()">
      <span class="card__height"><b>${cm(p.height)}</b> cm</span>
      ${f ? `<span class="card__finish">${f}</span>` : ""}
    </div>
    <div class="card__body">
      <p class="card__line">${esc(lineLabel(p.section))}</p>
      <h3>${esc(p.desc)}</h3>
      <ul class="card__specs">
        <li><span>Código</span><b>${esc(p.code)}</b></li>
        <li><span>Altura</span><b>${cm(p.height)} cm</b></li>
        <li><span>Espessura</span><b>${p.thick ? p.thick + " mm" : "N/D"}</b></li>
      </ul>
      <div class="card__prices">
        <div><span>Barra / peça</span><strong>${money.format(p.piece)}</strong></div>
        <div><span>Metro linear</span><strong>${money.format(p.meter)}</strong></div>
      </div>
    </div>
  </article>`;
}

function row(p) {
  return `<tr>
    <td class="mono">${esc(p.code)}</td>
    <td><div class="t-desc"><span class="t-thumb"><img src="${img(p)}" alt="" loading="lazy" width="60" height="45"></span>${esc(p.desc)}</div></td>
    <td>${esc(lineLabel(p.section))}</td>
    <td class="num">${cm(p.height)} cm</td>
    <td class="num">${p.thick ? p.thick + " mm" : "N/D"}</td>
    <td class="num price">${money.format(p.piece)}</td>
    <td class="num price">${money.format(p.meter)}</td>
  </tr>`;
}

function render() {
  const arr = filtered();
  const n = arr.length;
  $("count").textContent = `${n} ${n === 1 ? "produto encontrado" : "produtos encontrados"}`;
  $("grid").innerHTML = state.view === "grid" ? arr.map(card).join("") : "";
  $("tbody").innerHTML = state.view === "table" ? arr.map(row).join("") : "";
  $("grid").hidden = state.view !== "grid" || !n;
  $("tableWrap").hidden = state.view !== "table" || !n;
  $("empty").hidden = n > 0;
  $("clearBtn").hidden = !(state.q || state.height || state.line);

  document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.height === state.height)));
  document.querySelectorAll(".toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
}

function clearFilters() {
  Object.assign(state, { q: "", height: "", line: "" });
  $("search").value = "";
  $("line").value = "";
  render();
}

/* ---------- events ---------- */
$("search").addEventListener("input", (e) => { state.q = e.target.value; render(); });
$("line").addEventListener("change", (e) => { state.line = e.target.value; render(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("heightChips").addEventListener("click", (e) => {
  const c = e.target.closest(".chip");
  if (c) { state.height = c.dataset.height; render(); }
});
document.querySelector(".toggle").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  state.view = b.dataset.view;
  localStorage.setItem("sl-view", state.view);
  render();
});
$("clearBtn").addEventListener("click", clearFilters);
$("emptyClear").addEventListener("click", clearFilters);
$("printBtn").addEventListener("click", () => window.print());

render();
