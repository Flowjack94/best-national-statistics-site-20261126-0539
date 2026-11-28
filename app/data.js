"use strict";
/* DataNusa — angka resmi Badan Pusat Statistik (BPS).
   Setiap angka diberi sumber dan tahun. Yang dibulatkan diberi label. */
var DATANUSA = {
  meta: { country: "Indonesia", updated: "November 2026", source: "Badan Pusat Statistik (BPS)" },

  kpi: [
    { label: "Jumlah penduduk", value: "281,60", unit: "juta jiwa", year: "2024", source: "BPS" },
    { label: "PDB harga berlaku", value: "22.139", unit: "Rp triliun", year: "2024", source: "BPS" },
    { label: "Pertumbuhan ekonomi", value: "5,03", unit: "%", year: "2024", source: "BPS" },
    { label: "Inflasi (Des, y-on-y)", value: "1,57", unit: "%", year: "2024", source: "BPS" },
    { label: "Tingkat kemiskinan", value: "8,57", unit: "%", year: "Sep 2024", source: "BPS" },
    { label: "Pengangguran terbuka", value: "4,91", unit: "%", year: "Agu 2024", source: "BPS" },
    { label: "Indeks Pembangunan Manusia", value: "75,02", unit: "", year: "2024", source: "BPS" },
    { label: "Rasio gini", value: "0,379", unit: "", year: "Mar 2024", source: "BPS" }
  ],

  years: [2019, 2020, 2021, 2022, 2023, 2024],

  population: [266.91, 270.20, 272.68, 275.77, 278.69, 281.60], /* juta jiwa, estimasi tengah tahun, BPS */

  gdpNominal: [15833.9, 15434.2, 16976.7, 19588.4, 20892.4, 22139.0], /* Rp triliun, harga berlaku, BPS */
  gdpGrowth: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03], /* % y-on-y, BPS */
  inflation: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57], /* % Desember y-on-y, BPS */
  povertySep: [9.22, 10.19, 9.71, 9.57, 9.36, 8.57], /* % September, BPS */
  unemploymentAug: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91], /* % Agustus (TPT), BPS */
  giniMar: [0.380, 0.381, 0.381, 0.384, 0.379, 0.379], /* Maret, BPS */
  exports: [167.68, 163.19, 231.61, 291.90, 258.82, 264.70], /* US$ miliar, BPS */
  imports: [171.28, 141.57, 196.19, 237.52, 221.89, 233.66], /* US$ miliar, BPS */

  /* Pangsa PDB menurut lapangan usaha, 2024, %, BPS — dibulatkan satu desimal. */
  sectors: [
    { name: "Industri pengolahan", share: 19.1 },
    { name: "Perdagangan besar dan eceran", share: 13.0 },
    { name: "Pertanian, kehutanan, perikanan", share: 11.6 },
    { name: "Konstruksi", share: 9.9 },
    { name: "Pertambangan dan penggalian", share: 8.8 },
    { name: "Transportasi dan pergudangan", share: 5.7 },
    { name: "Informasi dan komunikasi", share: 4.3 },
    { name: "Jasa keuangan dan asuransi", share: 4.2 },
    { name: "Lapangan usaha lainnya", share: 23.4 }
  ],

  /* Struktur umur 2024, %, BPS — dibulatkan. */
  ageGroups: [
    { group: "0–14 tahun", share: 24.4 },
    { group: "15–64 tahun (usia kerja)", share: 68.9 },
    { group: "65 tahun ke atas", share: 6.7 }
  ],

  /* 15 provinsi berpenduduk terbesar, estimasi BPS 2024, juta jiwa. */
  provinces: [
    { name: "Jawa Barat", pop: 50.35 },
    { name: "Jawa Timur", pop: 41.81 },
    { name: "Jawa Tengah", pop: 37.89 },
    { name: "Sumatera Utara", pop: 15.59 },
    { name: "Banten", pop: 12.43 },
    { name: "DKI Jakarta", pop: 10.56 },
    { name: "Sulawesi Selatan", pop: 9.46 },
    { name: "Lampung", pop: 9.32 },
    { name: "Sumatera Selatan", pop: 8.84 },
    { name: "Riau", pop: 6.96 },
    { name: "Kalimantan Barat", pop: 5.99 },
    { name: "Sumatera Barat", pop: 5.88 },
    { name: "Nusa Tenggara Barat", pop: 5.65 },
    { name: "Aceh", pop: 5.58 },
    { name: "Bali", pop: 4.44 }
  ],
  totalPop2024: 281.60,

  /* Upah Minimum Provinsi 2025, Rp/bulan — Kemenaker / BPS. */
  ump2025: [
    { prov: "DKI Jakarta", wage: 5396761 },
    { prov: "Jawa Timur", wage: 2305985 },
    { prov: "DI Yogyakarta", wage: 2264080 },
    { prov: "Jawa Tengah", wage: 2169349 },
    { prov: "Jawa Barat", wage: 2169122 }
  ],

  highlights: [
    { title: "Penduduk tembus 281,6 juta jiwa", body: "Estimasi tengah tahun 2024: 281,60 juta jiwa, tumbuh 0,82% dari 2023. Pulau Jawa masih menampung 55,9% penduduk Indonesia.", source: "BPS, 2024" },
    { title: "Ekonomi tumbuh 5,03% di 2024", body: "PDB harga berlaku Rp22.139 triliun. Industri pengolahan tetap penyumbang terbesar: 19,1% PDB.", source: "BPS, 2024" },
    { title: "Kemiskinan terendah sepanjang sejarah pencatatan", body: "September 2024: 8,57% atau 24,06 juta jiwa — turun dari 9,36% setahun sebelumnya.", source: "BPS, Sep 2024" },
    { title: "Inflasi 2024 hanya 1,57%", body: "Inflasi Desember 2024 (y-on-y) terendah dalam lima tahun terakhir, setelah 5,51% pada 2022.", source: "BPS, 2024" },
    { title: "Surplus dagang US$31,04 miliar", body: "Ekspor 2024 US$264,70 miliar dikurangi impor US$233,66 miliar — surplus tahun kelima berturut-turut.", source: "BPS, 2024" }
  ]
};
