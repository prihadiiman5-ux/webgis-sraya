# WebGIS Zonasi dan Program SRaya

WebGIS peraturan zonasi RDTR Sungai Raya dan Sungai Raya Kepulauan, Kabupaten Bengkayang, Kalimantan Barat.

**Versi uji. Hasilnya informasi awal, bukan dokumen resmi.**

## Isi

- Simulasi permohonan KKPR dan KBLI, dengan cetak Pra KKPR
- Pola ruang, peraturan zonasi (ITBX) dan simulasi 3D
- Ketentuan khusus, termasuk KKOP
- Rencana infrastruktur
- Indikasi program pembangunan

## Menayangkan dengan GitHub Pages

1. Buka **Settings > Pages** di repositori ini.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pilih cabang `main` dan folder `/ (root)`, lalu **Save**.

Alamat halaman muncul di menu yang sama setelah selesai diproses.

## Menjalankan di komputer sendiri

Halaman membaca berkas di folder `data`, jadi perlu server lokal:

```
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Susunan berkas

- `index.html`: halaman dan seluruh logikanya
- `data/*.json`: zona, ITBX, ketentuan khusus, KKOP, prasarana, jalan, dan program
- `data/simulasi3d.js`: simulasi 3D
- `data/*.webp`, `data/*.mp4`: peta latar, foto, dan gambar bergerak

Pustaka: Leaflet dan three.js (tersimpan di `data`), html2canvas dan jsPDF (dari cdnjs). Peta latar daring: OpenStreetMap dan Esri.

Copyright @ GIS Research Development & Tim RDTR Sungai Raya - Sungai Raya Kepulauan
