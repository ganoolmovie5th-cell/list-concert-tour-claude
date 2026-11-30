# /images
Banner konser. Satu file per konser, nama file sama dengan `id` di `app.js`.

## Spesifikasi
- Nama: `<concert-id>.jpeg` (contoh `bts-jakarta-2026.jpeg`)
- Rasio sekitar 1.9:1 (kartu tampil 380×200), minimal 760×400, ideal 1200×630
- JPEG, maksimal sekitar 150 KB
- Teks dan wajah penting di 80% bagian tengah; tepi terpotong di kartu

## Memasang
1. Taruh file di folder ini.
2. Tambah baris di `ARTIST_IMAGES` (`app.js`):
   ```js
   'bts-jakarta-2026': WEB_BASE + '/images/bts-jakarta-2026.jpeg?v=3',
   ```
3. Mengganti gambar yang sudah ada: naikkan angka `?v=`. Cloudflare menyimpan respons gambar 24 jam, termasuk 404, jadi URL yang sama tidak diperbarui sampai angkanya berubah.
4. Jangan memuat gambar dari URL produksi sebelum file ter-deploy (tes lokal memakai `WEB_BASE`). Respons 404-nya ikut ter-cache.

## Konser yang belum punya banner
Per 24 Nov 2026:

| Concert ID | Status |
|---|---|
| `top-pre-studio-jakarta-2026` | ❌ Belum ada |
| `malcolm-todd-jakarta-2026` | ❌ Belum ada |
| `n-flying-jakarta-2027` | ❌ Belum ada |
| `akmu-jakarta-2027` | ❌ Belum ada |
| `exo-kase-jakarta-2027` | ❌ Belum ada |
| `txt-jakarta-2027` | ❌ Belum ada |
| `nct-wish-jakarta-2027` | ❌ Belum ada |
| `iu-jakarta-2027` | ❌ Belum ada |

## Sumber foto yang direkomendasikan
- Foto official dari akun Instagram/Twitter resmi artis
- Screenshot dari YouTube MV/concert official
- Foto dari press release promotor

> ⚠ Pastikan foto yang diupload bukan untuk keperluan komersial.
