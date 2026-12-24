// produk.js - data produk dan fungsi untuk menampilkan produk (NOMOR_WA ada di main.js)

// Daftar produk (satu sumber data untuk Beranda, Katalog, dan Detail Produk)
const PRODUK = [
  {
    "id": 0,
    "nama": "Brownies Cokelat",
    "harga": "Rp25.000",
    "desc": "Brownies cokelat lembut dan nikmat.",
    "img": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    "badge": "Best Seller"
  },
  {
    "id": 1,
    "nama": "Dessert Stroberi",
    "harga": "Rp20.000",
    "desc": "Dessert creamy dengan rasa manis dan segar.",
    "img": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
    "badge": ""
  },
  {
    "id": 2,
    "nama": "Tiramisu Cup",
    "harga": "Rp18.000",
    "desc": "Dessert lembut dengan krim dan cokelat.",
    "img": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
    "badge": ""
  },
  {
    "id": 3,
    "nama": "Donat Mini",
    "harga": "Rp15.000",
    "desc": "Donat empuk dengan topping manis.",
    "img": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80",
    "badge": "Baru"
  }
];

// Membuat HTML satu kartu produk
function kartuProduk(p) {
  const badge = p.badge
    ? `<span class="absolute top-2 left-2 bg-[#a6536a] text-white text-xs font-bold px-3 py-1 rounded-full shadow">${p.badge}</span>`
    : "";
  return `<article class="bg-white dark:bg-gray-800 rounded-[14px] overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition">
    <div class="relative">
      <img src="${p.img}" alt="${p.nama}" class="block w-full h-[190px] object-contain">
      ${badge}
    </div>
    <div class="p-4">
      <h3 class="text-lg font-bold text-[#843f55] dark:text-pink-300 mb-2">${p.nama}</h3>
      <p class="text-sm leading-normal min-h-[42px] mb-2">${p.desc}</p>
      <p class="text-[19px] font-bold text-[#a6536a] dark:text-pink-300 mb-3">${p.harga}</p>
      <a href="detail-produk.html?id=${p.id}" class="block text-center bg-[#a6536a] text-white px-5 py-3 rounded-lg hover:bg-[#843f55] transition">Lihat Detail</a>
    </div>
  </article>`;
}

// Menampilkan daftar produk ke elemen tertentu (daftarId = produk tertentu saja, boleh dikosongkan)
function tampilkanProduk(idElemen, daftarId) {
  const el = document.getElementById(idElemen);
  if (!el) return;
  const daftar = daftarId ? PRODUK.filter(p => daftarId.includes(p.id)) : PRODUK;
  el.innerHTML = daftar.map(kartuProduk).join("");
}

// Halaman detail: membaca ?id= dari alamat, kalau kosong tampilkan produk pertama
function tampilkanDetail() {
  const id = new URLSearchParams(location.search).get("id") ?? 0;
  const p = PRODUK[id];
  const isi = document.getElementById("isi");
  if (!p) {
    isi.innerHTML = '<p>Produk tidak ditemukan. <a href="katalog.html" class="underline">Kembali ke Katalog</a></p>';
    return;
  }
  document.title = p.nama + " | Zijah Sweet Treats";
  document.getElementById("crumb").textContent = p.nama;
  const badge = p.badge
    ? `<span class="inline-block bg-[#a6536a] text-white text-xs font-bold px-3 py-1 rounded-full mb-2">${p.badge}</span>`
    : "";
  const pesanWA = encodeURIComponent("Halo Zijah Sweet Treats, saya ingin memesan " + p.nama);
  isi.innerHTML = `
    <img src="${p.img}" alt="${p.nama}" class="w-full h-[280px] object-contain rounded-lg">
    <div>
      ${badge}
      <h1 class="text-3xl font-bold text-[#843f55] dark:text-pink-300 mb-2">${p.nama}</h1>
      <p class="mb-3">${p.desc}</p>
      <p class="text-2xl font-bold text-[#a6536a] dark:text-pink-300 mb-4">${p.harga}</p>
      <a href="https://wa.me/${NOMOR_WA}?text=${pesanWA}" target="_blank" rel="noopener" class="inline-block bg-[#a6536a] text-white px-5 py-3 rounded-lg shadow-md cursor-pointer hover:bg-[#843f55] hover:shadow-lg hover:-translate-y-0.5 transition">Pesan via WhatsApp</a>
    </div>`;
}

