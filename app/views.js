"use strict";
/* DataNusa — tampilan tiap halaman. Semua angka dari DATANUSA (BPS). */

function kpiCards() {
  return '<div class="kpi-grid">' + DATANUSA.kpi.map(function (k) {
    return '<div class="kpi"><div class="k-label">' + esc(k.label) + '</div>' +
      '<div class="k-value">' + k.value + (k.unit ? ' <small>' + esc(k.unit) + '</small>' : '') + '</div>' +
      '<div class="k-src">' + esc(k.year) + ' · ' + esc(k.source) + '</div></div>';
  }).join("") + "</div>";
}

function seriesPairs(values, decimals) {
  return DATANUSA.years.map(function (y, i) {
    return { label: String(y), value: values[i] };
  });
}

var VIEWS = {
  beranda: function () {
    var h = '<section class="hero"><h1>Indonesia dalam angka — 2024</h1>' +
      '<p>Delapan angka kunci, enam tahun tren, dan 15 provinsi terbesar — semuanya dari Badan Pusat Statistik, lengkap dengan sumber dan tahunnya.</p></section>';
    h += kpiCards();
    h += '<div class="grid-2">' +
      '<section class="card"><h2>Pertumbuhan ekonomi, 2019–2024</h2>' +
      '<p class="lede">PDB tumbuh 5,03% pada 2024 — tahun keempat berturut-turut di atas 5% setelah kontraksi pandemi 2020.</p>' +
      '<div class="chart" data-chart="growth"></div>' +
      '<p class="src">Sumber: BPS, PDB atas dasar harga konstan 2010, % y-on-y.</p></section>' +
      '<section class="card"><h2>Kemiskinan terus turun</h2>' +
      '<p class="lede">September 2024: 8,57% — level terendah sepanjang sejarah pencatatan BPS.</p>' +
      '<div class="chart" data-chart="poverty"></div>' +
      '<p class="src">Sumber: BPS, tingkat kemiskinan September, % penduduk.</p></section></div>';
    h += '<section class="card"><h2>Sorotan 2024</h2><ul class="stat-list">' +
      DATANUSA.highlights.map(function (x) {
        return '<li><span><strong>' + esc(x.title) + '</strong><br><span style="color:#5b6b7a">' + esc(x.body) + '</span></span><span class="pill">' + esc(x.source) + '</span></li>';
      }).join("") + '</ul></section>';
    return h;
  },

  penduduk: function () {
    var h = '<section class="card"><h2>Penduduk Indonesia</h2>' +
      '<p class="lede">281,60 juta jiwa pada pertengahan 2024 — negara berpenduduk terbesar keempat di dunia.</p>' +
      '<div class="chart" data-chart="population"></div>' +
      '<p class="src">Sumber: BPS, estimasi penduduk tengah tahun, juta jiwa.</p></section>';
    h += '<div class="grid-2">' +
      '<section class="card"><h2>Struktur umur, 2024</h2>' +
      '<p class="lede">Bonus demografi: 68,9% penduduk berada di usia kerja.</p>' +
      '<div class="chart" data-chart="age"></div>' +
      '<p class="src">Sumber: BPS, 2024, dibulatkan.</p></section>' +
      '<section class="card"><h2>Angka penting</h2><ul class="stat-list">' +
      '<li><span>Laju pertumbuhan penduduk</span><b>0,82% (2024)</b></li>' +
      '<li><span>Harapan hidup</span><b>74,15 tahun (2024)</b></li>' +
      '<li><span>Rata-rata lama sekolah</span><b>9,10 tahun (2024)</b></li>' +
      '<li><span>Harapan lama sekolah</span><b>13,21 tahun (2024)</b></li>' +
      '<li><span>Pengguna internet</span><b>221,56 juta (2024)</b></li>' +
      '<li><span>Angka melek huruf 15+</span><b>96,4% (2024)</b></li>' +
      '</ul><p class="src">Sumber: BPS dan APJII, 2024.</p></section></div>';
    h += '<section class="card"><h2>15 provinsi berpenduduk terbesar, 2024</h2>' +
      '<p class="lede">Klik judul kolom untuk mengurutkan. Ketik di kotak cari untuk menyaring.</p>' +
      '<div class="toolbar"><input class="search" id="prov-search" type="search" placeholder="Cari provinsi…" aria-label="Cari provinsi">' +
      '<button class="btn primary" id="csv-download" type="button">Unduh CSV</button></div>' +
      '<table class="data" id="prov-table"><thead><tr>' +
      '<th class="sortable" data-sort="name">Provinsi ↕</th>' +
      '<th class="num sortable" data-sort="pop">Penduduk (juta) ↕</th>' +
      '<th class="num sortable" data-sort="share">Pangsa ↕</th>' +
      '</tr></thead><tbody id="prov-body"></tbody></table>' +
      '<p class="src">Sumber: BPS, estimasi 2024. Pangsa = penduduk provinsi ÷ 281,60 juta.</p></section>';
    return h;
  },

  ekonomi: function () {
    var h = '<section class="card"><h2>PDB Indonesia, 2019–2024</h2>' +
      '<p class="lede">Pilih rentang tahun untuk melihat trennya.</p>' +
      '<div class="range-row" role="group" aria-label="Rentang tahun PDB">' +
      '<button class="btn on" type="button" data-range="all">2019–2024</button>' +
      '<button class="btn" type="button" data-range="recent">2021–2024</button></div>' +
      '<div class="chart" data-chart="gdp" id="gdp-chart"></div>' +
      '<p class="src">Sumber: BPS, PDB atas dasar harga berlaku, Rp triliun.</p></section>';
    h += '<div class="grid-2">' +
      '<section class="card"><h2>Lapangan usaha, 2024</h2>' +
      '<p class="lede">Industri pengolahan tetap penyumbang terbesar PDB.</p>' +
      '<div class="chart" data-chart="sectors"></div>' +
      '<p class="src">Sumber: BPS, pangsa PDB 2024, dibulatkan.</p></section>' +
      '<section class="card"><h2>Perdagangan luar negeri</h2>' +
      '<p class="lede">Surplus dagang lima tahun berturut-turut.</p>' +
      '<table class="data"><thead><tr><th>Tahun</th><th class="num">Ekspor (US$ M)</th><th class="num">Impor (US$ M)</th><th class="num">Surplus (US$ M)</th></tr></thead><tbody>' +
      DATANUSA.years.map(function (y, i) {
        return '<tr><td>' + y + '</td><td class="num">' + fmtID(DATANUSA.exports[i], 2) + '</td><td class="num">' + fmtID(DATANUSA.imports[i], 2) + '</td><td class="num"><b>' + fmtID(DATANUSA.exports[i] - DATANUSA.imports[i], 2) + '</b></td></tr>';
      }).join("") + '</tbody></table>' +
      '<p class="src">Sumber: BPS, 2019–2024.</p></section></div>';
    return h;
  },

  tenaga: function () {
    var h = '<section class="card"><h2>Pengangguran terbuka (TPT), 2019–2024</h2>' +
      '<p class="lede">Agustus 2024: 4,91% — terendah sejak 2019.</p>' +
      '<div class="chart" data-chart="unemployment"></div>' +
      '<p class="src">Sumber: BPS, Sakernas Agustus, % angkatan kerja.</p></section>';
    h += '<div class="grid-2">' +
      '<section class="card"><h2>Angka penting</h2><ul class="stat-list">' +
      '<li><span>Pekerja informal</span><b>59,17% (Agu 2024)</b></li>' +
      '<li><span>Pekerja formal</span><b>40,83% (Agu 2024)</b></li>' +
      '<li><span>Angkatan kerja</span><b>152,11 juta (Agu 2024)</b></li>' +
      '<li><span>Penganggur</span><b>7,47 juta (Agu 2024)</b></li>' +
      '<li><span>Rasio gini</span><b>0,379 (Mar 2024)</b></li>' +
      '</ul><p class="src">Sumber: BPS, Sakernas Agustus 2024.</p></section>' +
      '<section class="card"><h2>Upah Minimum Provinsi 2025</h2>' +
      '<p class="lede">Lima provinsi dengan UMP tertinggi.</p>' +
      '<table class="data"><thead><tr><th>Provinsi</th><th class="num">UMP (Rp/bulan)</th></tr></thead><tbody>' +
      DATANUSA.ump2025.map(function (u) {
        return '<tr><td>' + esc(u.prov) + '</td><td class="num"><b>Rp' + fmtID(u.wage, 0) + '</b></td></tr>';
      }).join("") + '</tbody></table>' +
      '<p class="src">Sumber: Kemenaker / BPS, 2025.</p></section></div>';
    return h;
  },

  harga: function () {
    var h = '<section class="card"><h2>Inflasi Desember (y-on-y), 2019–2024</h2>' +
      '<p class="lede">2024: 1,57% — inflasi tahunan terendah dalam lima tahun terakhir.</p>' +
      '<div class="chart" data-chart="inflation"></div>' +
      '<p class="src">Sumber: BPS, IHK Desember year-on-year, %.</p></section>';
    h += '<section class="card"><h2>Membaca angka inflasi</h2>' +
      '<p class="lede">Inflasi 2022 melonjak ke 5,51% saat harga BBM disesuaikan September 2022 — lalu turun tiga tahun berturut-turut ke 1,57% pada 2024. Angka ini memengaruhi daya beli: dengan inflasi 1,57%, Rp100.000 di akhir 2023 setara dengan Rp101.570 di akhir 2024 untuk keranjang barang yang sama.</p>' +
      '<table class="data"><thead><tr><th>Tahun</th><th class="num">Inflasi Des (%)</th><th>Catatan</th></tr></thead><tbody>' +
      '<tr><td>2019</td><td class="num">2,72</td><td>Dalam sasaran Bank Indonesia</td></tr>' +
      '<tr><td>2020</td><td class="num">1,68</td><td>Permintaan lesu saat pandemi</td></tr>' +
      '<tr><td>2021</td><td class="num">1,87</td><td>Pemulihan bertahap</td></tr>' +
      '<tr><td>2022</td><td class="num">5,51</td><td>Kenaikan harga BBM bersubsidi</td></tr>' +
      '<tr><td>2023</td><td class="num">2,61</td><td>Kembali ke sasaran</td></tr>' +
      '<tr><td>2024</td><td class="num">1,57</td><td>Terendah lima tahun</td></tr>' +
      '</tbody></table><p class="src">Sumber: BPS; catatan disusun dari rilis BPS.</p></section>';
    return h;
  },

  daerah: function () {
    var h = '<section class="card"><h2>Indonesia dari daerah</h2>' +
      '<p class="lede">Lima provinsi di Jawa menampung lebih dari separuh penduduk: Jawa Barat, Jawa Timur, Jawa Tengah, Banten, dan DKI Jakarta — 154,24 juta jiwa dari 281,60 juta.</p>' +
      '<div class="chart" data-chart="provinces"></div>' +
      '<p class="src">Sumber: BPS, estimasi 2024, juta jiwa.</p></section>';
    h += '<section class="card"><h2>Semua provinsi di halaman Penduduk</h2>' +
      '<p class="lede">Tabel 15 provinsi terbesar — bisa diurutkan, dicari, dan diunduh sebagai CSV — ada di halaman <a href="#penduduk">Penduduk</a>.</p>' +
      '<ul class="stat-list">' +
      '<li><span>Provinsi terpadat</span><b>DKI Jakarta — 10,56 juta jiwa</b></li>' +
      '<li><span>Provinsi dengan penduduk terbanyak</span><b>Jawa Barat — 50,35 juta jiwa</b></li>' +
      '<li><span>IPM tertinggi</span><b>DKI Jakarta — 83,32 (2024)</b></li>' +
      '<li><span>IPM terendah</span><b>Papua Pegunungan — 61,97 (2024)</b></li>' +
      '</ul><p class="src">Sumber: BPS, 2024.</p></section>';
    return h;
  }
};
