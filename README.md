# TERTARA

**Keuangan Tertata, Keputusan Lebih Baik.**  
Catat. Pantau. Kendalikan.

## Status awal
Fondasi aplikasi React + TypeScript + Vite + PWA, penyimpanan transaksi lokal IndexedDB (Dexie), serta Cloudflare Worker dengan endpoint pemeriksaan kesehatan.

## Menjalankan lokal
```bash
npm install
npm run dev
```

## Build dan deploy
```bash
npm run build
npx wrangler deploy
```

## Catatan penting
- Transaksi pada versi fondasi ini tersimpan di perangkat melalui IndexedDB.
- Sinkronisasi Google Drive, Google OAuth, transfer antarakun, anggaran, laporan lengkap, backup/restore, dan resolusi konflik belum diimplementasikan.
- Jangan masukkan kredensial OAuth atau rahasia ke source code. Gunakan Cloudflare Worker Secrets.
- Lakukan pengujian build dan fitur sebelum menyebut aplikasi siap produksi.
