"use strict";
/* DataNusa — router hash, penggambar grafik, dan semua kontrol halaman. */

var ROUTES = ["beranda", "penduduk", "ekonomi", "tenaga", "harga", "daerah"];
var gdpRange = "all";
var provSort = { key: "pop", dir: -1 };
var provQuery = "";

function currentRoute() {
  var h = (location.hash || "#beranda").replace("#", "");
  return ROUTES.indexOf(h) >= 0 ? h : "beranda";
}

function drawChart(kind, el) {
  if (kind === "growth") el.innerHTML = lineChart(seriesPairs(DATANUSA.gdpGrowth, 2), { unit: "%", decimals: 2 });
  else if (kind === "poverty") el.innerHTML = lineChart(seriesPairs(DATANUSA.povertySep, 2), { unit: "%", decimals: 2, color: "#0f2a43" });
  else if (kind === "population") el.innerHTML = barChart(seriesPairs(DATANUSA.population, 2), { unit: "jt", decimals: 2 });
  else if (kind === "age") el.innerHTML = hbarChart(DATANUSA.ageGroups.map(function (a) { return { label: a.group, value: a.share }; }));
  else if (kind === "gdp") {
    var years = DATANUSA.years, vals = DATANUSA.gdpNominal;
    if (gdpRange === "recent") { years = years.slice(2); vals = vals.slice(2); }
    el.innerHTML = barChart(years.map(function (y, i) { return { label: String(y), value: vals[i] }; }), { decimals: 0, color: "#0f2a43" });
  }
  else if (kind === "sectors") el.innerHTML = hbarChart(DATANUSA.sectors.map(function (s) { return { label: s.name, value: s.share }; }));
  else if (kind === "unemployment") el.innerHTML = lineChart(seriesPairs(DATANUSA.unemploymentAug, 2), { unit: "%", decimals: 2, color: "#b3541e" });
  else if (kind === "inflation") el.innerHTML = lineChart(seriesPairs(DATANUSA.inflation, 2), { unit: "%", decimals: 2, color: "#e8a13a" });
  else if (kind === "provinces") {
    var top = DATANUSA.provinces.slice(0, 8);
    el.innerHTML = hbarChart(top.map(function (p) { return { label: p.name, value: p.pop }; }), { color: "#0e7c7b" });
  }
}

function drawAllCharts() {
  var nodes = document.querySelectorAll("[data-chart]");
  for (var i = 0; i < nodes.length; i++) drawChart(nodes[i].getAttribute("data-chart"), nodes[i]);
}

function renderProvTable() {
  var body = document.getElementById("prov-body");
  if (!body) return;
  var rows = DATANUSA.provinces.map(function (p) {
    return { name: p.name, pop: p.pop, share: p.pop / DATANUSA.totalPop2024 * 100 };
  });
  if (provQuery) {
    var q = provQuery.toLowerCase();
    rows = rows.filter(function (r) { return r.name.toLowerCase().indexOf(q) >= 0; });
  }
  rows.sort(function (a, b) {
    var k = provSort.key;
    if (k === "name") return provSort.dir * (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    return provSort.dir * (a[k] - b[k]);
  });
  body.innerHTML = rows.map(function (r) {
    return '<tr><td>' + esc(r.name) + '</td><td class="num">' + fmtID(r.pop, 2) + '</td><td class="num">' + fmtID(r.share, 2) + '%</td></tr>';
  }).join("") || '<tr><td colspan="3">Tidak ada provinsi yang cocok.</td></tr>';
}

function downloadCSV() {
  var lines = ["Provinsi,Penduduk (juta jiwa),Pangsa (%)"];
  DATANUSA.provinces.forEach(function (p) {
    lines.push(p.name + "," + String(p.pop).replace(".", ",") + "," + fmtID(p.pop / DATANUSA.totalPop2024 * 100, 2));
  });
  var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "datanusa-provinsi-2024.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
}

function render() {
  var route = currentRoute();
  var view = document.getElementById("view");
  view.innerHTML = VIEWS[route]();
  var links = document.querySelectorAll(".nav a");
  for (var i = 0; i < links.length; i++) {
    links[i].classList.toggle("active", links[i].getAttribute("data-route") === route);
  }
  drawAllCharts();
  renderProvTable();
  window.scrollTo(0, 0);
}

document.addEventListener("click", function (e) {
  var t = e.target;
  if (t && t.getAttribute && t.getAttribute("data-range")) {
    gdpRange = t.getAttribute("data-range");
    var btns = document.querySelectorAll("[data-range]");
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle("on", btns[i] === t);
    var g = document.getElementById("gdp-chart");
    if (g) drawChart("gdp", g);
  }
  if (t && t.id === "csv-download") downloadCSV();
  var th = t && t.closest ? t.closest("th.sortable") : null;
  if (th) {
    var key = th.getAttribute("data-sort");
    if (provSort.key === key) provSort.dir *= -1;
    else { provSort.key = key; provSort.dir = key === "name" ? 1 : -1; }
    renderProvTable();
  }
});

document.addEventListener("input", function (e) {
  if (e.target && e.target.id === "prov-search") {
    provQuery = e.target.value;
    renderProvTable();
  }
});

window.addEventListener("hashchange", render);
render();
