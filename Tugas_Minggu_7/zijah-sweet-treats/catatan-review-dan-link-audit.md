# Catatan Review dan Link Audit - Minggu 7

## Review 10 halaman (otomatis)

| Halaman | main.js | Navigasi/Sidebar | Footer | Judul | Tanpa onclick inline |
|---|---|---|---|---|---|
| admin/dashboard.html | Ya (../assets/js/main.js) | Ya | Ya | Ya | Ya |
| admin/edit-produk.html | Ya (../assets/js/main.js) | Ya | Ya | Ya | Ya |
| admin/login.html | Ya (../assets/js/main.js) | - | - | Ya | Ya |
| admin/produk.html | Ya (../assets/js/main.js) | Ya | Ya | Ya | Ya |
| admin/tambah-produk.html | Ya (../assets/js/main.js) | Ya | Ya | Ya | Ya |
| detail-produk.html | Ya (assets/js/main.js) | Ya | Ya | Ya | Ya |
| index.html | Ya (assets/js/main.js) | Ya | Ya | Ya | Ya |
| katalog.html | Ya (assets/js/main.js) | Ya | Ya | Ya | Ya |
| kontak.html | Ya (assets/js/main.js) | Ya | Ya | Ya | Ya |
| tentang.html | Ya (assets/js/main.js) | Ya | Ya | Ya | Ya |

## Link audit (otomatis)

| Berkas | Link / berkas yang dipanggil | Status |
|---|---|---|
| admin/dashboard.html | ../assets/css/style.css | OK |
| admin/dashboard.html | ../assets/js/main.js | OK |
| admin/dashboard.html | ../index.html | OK |
| admin/dashboard.html | dashboard.html | OK |
| admin/dashboard.html | login.html | OK |
| admin/dashboard.html | produk.html | OK |
| admin/dashboard.html | tambah-produk.html | OK |
| admin/edit-produk.html | ../assets/css/style.css | OK |
| admin/edit-produk.html | ../assets/js/main.js | OK |
| admin/edit-produk.html | ../index.html | OK |
| admin/edit-produk.html | dashboard.html | OK |
| admin/edit-produk.html | login.html | OK |
| admin/edit-produk.html | produk.html | OK |
| admin/edit-produk.html | tambah-produk.html | OK |
| admin/login.html | ../assets/css/style.css | OK |
| admin/login.html | ../assets/js/main.js | OK |
| admin/login.html | ../index.html | OK |
| admin/login.html | dashboard.html | OK |
| admin/produk.html | ../assets/css/style.css | OK |
| admin/produk.html | ../assets/js/main.js | OK |
| admin/produk.html | ../detail-produk.html?id=0 | OK |
| admin/produk.html | ../detail-produk.html?id=1 | OK |
| admin/produk.html | ../detail-produk.html?id=2 | OK |
| admin/produk.html | ../detail-produk.html?id=3 | OK |
| admin/produk.html | ../index.html | OK |
| admin/produk.html | dashboard.html | OK |
| admin/produk.html | edit-produk.html | OK |
| admin/produk.html | login.html | OK |
| admin/produk.html | produk.html | OK |
| admin/produk.html | tambah-produk.html | OK |
| admin/tambah-produk.html | ../assets/css/style.css | OK |
| admin/tambah-produk.html | ../assets/js/main.js | OK |
| admin/tambah-produk.html | ../index.html | OK |
| admin/tambah-produk.html | dashboard.html | OK |
| admin/tambah-produk.html | login.html | OK |
| admin/tambah-produk.html | produk.html | OK |
| admin/tambah-produk.html | tambah-produk.html | OK |
| detail-produk.html | admin/login.html | OK |
| detail-produk.html | assets/css/style.css | OK |
| detail-produk.html | assets/js/main.js | OK |
| detail-produk.html | assets/js/produk.js | OK |
| detail-produk.html | index.html | OK |
| detail-produk.html | katalog.html | OK |
| detail-produk.html | kontak.html | OK |
| detail-produk.html | tentang.html | OK |
| index.html | admin/login.html | OK |
| index.html | assets/css/style.css | OK |
| index.html | assets/js/main.js | OK |
| index.html | assets/js/produk.js | OK |
| index.html | index.html | OK |
| index.html | katalog.html | OK |
| index.html | kontak.html | OK |
| index.html | tentang.html | OK |
| katalog.html | admin/login.html | OK |
| katalog.html | assets/css/style.css | OK |
| katalog.html | assets/js/main.js | OK |
| katalog.html | assets/js/produk.js | OK |
| katalog.html | index.html | OK |
| katalog.html | katalog.html | OK |
| katalog.html | kontak.html | OK |
| katalog.html | tentang.html | OK |
| kontak.html | admin/login.html | OK |
| kontak.html | assets/css/style.css | OK |
| kontak.html | assets/js/main.js | OK |
| kontak.html | assets/js/produk.js | OK |
| kontak.html | index.html | OK |
| kontak.html | katalog.html | OK |
| kontak.html | kontak.html | OK |
| kontak.html | tentang.html | OK |
| tentang.html | admin/login.html | OK |
| tentang.html | assets/css/style.css | OK |
| tentang.html | assets/js/main.js | OK |
| tentang.html | assets/js/produk.js | OK |
| tentang.html | index.html | OK |
| tentang.html | katalog.html | OK |
| tentang.html | kontak.html | OK |
| tentang.html | tentang.html | OK |
| assets/js/produk.js | katalog.html | OK |
| assets/js/produk.js | detail-produk.html?id= | OK |

## Cek manual sebelum dikumpulkan

1. Buka tiap halaman di Chrome dan lihat konsol (F12, tab Console): harus muncul tulisan main.js terhubung dan tidak ada tulisan merah.
2. admin/produk.html: klik Hapus, cek modal (Batal, tombol Escape, klik latar gelap, dan Ya Hapus).
3. tentang.html: klik tiap pertanyaan FAQ (buka dan tutup).
4. admin/tambah-produk.html: klik Simpan Produk dengan kolom kosong, lalu isi lengkap.
5. kontak.html: ketik di kolom pesan dan lihat penghitung karakternya.
6. Coba tombol Mode Gelap, lalu refresh halaman (tema harus tetap).