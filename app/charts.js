"use strict";
/* DataNusa — penggambar grafik SVG murni, tanpa pustaka luar. */

function fmtID(n, decimals) {
  var parts = Number(n).toFixed(decimals === undefined ? 2 : decimals).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return parts.join(",");
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* Grafik batang vertikal. data: [{label, value}], opts: {unit, color, height, decimals} */
function barChart(data, opts) {
  var o = opts || {};
  var W = 640, H = o.height || 260, padL = 52, padB = 30, padT = 26, padR = 10;
  var max = 0;
  data.forEach(function (d) { if (d.value > max) max = d.value; });
  if (max <= 0) max = 1;
  var innerW = W - padL - padR, innerH = H - padT - padB;
  var bw = Math.min(56, innerW / data.length * 0.62);
  var step = innerW / data.length;
  var color = o.color || "#0e7c7b";
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik batang">';
  out += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#d9e2ea"/>';
  out += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#d9e2ea"/>';
  data.forEach(function (d, i) {
    var h = d.value / max * innerH;
    var x = padL + i * step + (step - bw) / 2;
    var y = H - padB - h;
    out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" fill="' + color + '"/>';
    out += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#0f2a43">' + fmtID(d.value, o.decimals === undefined ? 1 : o.decimals) + (o.unit ? " " + o.unit : "") + '</text>';
    out += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="12" fill="#5b6b7a">' + esc(d.label) + '</text>';
  });
  out += "</svg>";
  return out;
}

/* Grafik garis. data: [{label, value}], opts: {unit, color, height, decimals, ymin} */
function lineChart(data, opts) {
  var o = opts || {};
  var W = 640, H = o.height || 260, padL = 52, padB = 30, padT = 26, padR = 16;
  var vals = data.map(function (d) { return d.value; });
  var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  if (o.ymin !== undefined) min = Math.min(min, o.ymin);
  if (max === min) max = min + 1;
  var pad = (max - min) * 0.15 || 1;
  min -= pad; max += pad;
  var innerW = W - padL - padR, innerH = H - padT - padB;
  function X(i) { return padL + (data.length === 1 ? innerW / 2 : i / (data.length - 1) * innerW); }
  function Y(v) { return padT + (1 - (v - min) / (max - min)) * innerH; }
  var color = o.color || "#0e7c7b";
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik garis">';
  out += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#d9e2ea"/>';
  out += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#d9e2ea"/>';
  var pts = data.map(function (d, i) { return X(i).toFixed(1) + "," + Y(d.value).toFixed(1); }).join(" ");
  out += '<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  data.forEach(function (d, i) {
    out += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(d.value).toFixed(1) + '" r="4.5" fill="#fff" stroke="' + color + '" stroke-width="2.5"/>';
    out += '<text x="' + X(i).toFixed(1) + '" y="' + (Y(d.value) - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#0f2a43">' + fmtID(d.value, o.decimals === undefined ? 2 : o.decimals) + (o.unit ? " " + o.unit : "") + '</text>';
    out += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="12" fill="#5b6b7a">' + esc(d.label) + '</text>';
  });
  out += "</svg>";
  return out;
}

/* Grafik batang horizontal untuk pangsa. data: [{label, value}] */
function hbarChart(data, opts) {
  var o = opts || {};
  var W = 640, rowH = 34, padT = 8, padB = 8, labelW = 210;
  var H = padT + padB + data.length * rowH;
  var max = 0;
  data.forEach(function (d) { if (d.value > max) max = d.value; });
  var color = o.color || "#0e7c7b";
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik batang horizontal">';
  data.forEach(function (d, i) {
    var y = padT + i * rowH;
    var bw = (d.value / max) * (W - labelW - 64);
    out += '<text x="0" y="' + (y + 19) + '" font-size="13" fill="#1c2733">' + esc(d.label) + '</text>';
    out += '<rect x="' + labelW + '" y="' + (y + 4) + '" width="' + bw.toFixed(1) + '" height="20" rx="3" fill="' + color + '"/>';
    out += '<text x="' + (labelW + bw + 8).toFixed(1) + '" y="' + (y + 19) + '" font-size="13" font-weight="700" fill="#0f2a43">' + fmtID(d.value, 1) + '%</text>';
  });
  out += "</svg>";
  return out;
}
