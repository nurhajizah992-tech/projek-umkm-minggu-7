// main.js - JavaScript untuk semua halaman (publik dan admin)
// Praktik yang dipakai: const sebagai default (let hanya kalau nilainya berubah), perbandingan pakai ===,
// hasil querySelector disimpan di variabel, pesan pakai textContent, tampilan diubah lewat classList,
// dan event.preventDefault() di listener submit.

const NOMOR_WA = "6289531594805";
const namaHalaman = location.pathname.split("/").pop();
console.log("main.js terhubung di halaman:", namaHalaman);

// ---------- Fungsi bantu ----------
function bacaTema() {
  try {
    return localStorage.getItem("tema");
  } catch (error) {
    return null;
  }
}

function simpanTema(nilai) {
  try {
    localStorage.setItem("tema", nilai);
  } catch (error) {
    console.log("Tema tidak bisa disimpan:", error);
  }
}

function tampilkanPesan(elemen, teks, berhasil) {
  elemen.textContent = teks;
  elemen.classList.remove("hidden", "text-green-600", "text-red-500");
  elemen.classList.add(berhasil ? "text-green-600" : "text-red-500");
}

// ---------- 1. Mode gelap (diingat lewat localStorage) ----------
if (bacaTema() === "gelap") {
  document.documentElement.classList.add("dark");
}
const tombolGelap = document.querySelector("#tombol-gelap");
if (tombolGelap) {
  tombolGelap.addEventListener("click", function () {
    const gelapAktif = document.documentElement.classList.toggle("dark");
    simpanTema(gelapAktif ? "gelap" : "terang");
  });
}

// ---------- 2. Accordion FAQ (halaman Tentang) ----------
const tombolAccordion = document.querySelectorAll(".accordion-tombol");
tombolAccordion.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    const sedangTerbuka = tombol.getAttribute("aria-expanded") === "true";

    // tutup semua dulu, supaya hanya satu jawaban yang terbuka
    tombolAccordion.forEach(function (lain) {
      const isiLain = document.querySelector("#" + lain.getAttribute("aria-controls"));
      lain.setAttribute("aria-expanded", "false");
      lain.querySelector(".accordion-ikon").textContent = "+";
      isiLain.classList.add("hidden");
    });

    // buka yang diklik (kecuali tadi memang sedang terbuka)
    if (!sedangTerbuka) {
      const isi = document.querySelector("#" + tombol.getAttribute("aria-controls"));
      tombol.setAttribute("aria-expanded", "true");
      tombol.querySelector(".accordion-ikon").textContent = "−";
      isi.classList.remove("hidden");
    }
  });
});

// ---------- 3. Modal konfirmasi Hapus (admin/produk.html) ----------
const modalHapus = document.querySelector("#modal-hapus");
if (modalHapus) {
  const namaDihapus = document.querySelector("#nama-produk-hapus");
  const tombolBatal = document.querySelector("#batal-hapus");
  const tombolYa = document.querySelector("#konfirmasi-hapus");
  const pesanAdmin = document.querySelector("#pesan-admin");
  const semuaTombolHapus = document.querySelectorAll(".btn-hapus");
  let barisTerpilih = null; // satu-satunya let: nilainya berubah tiap tombol Hapus diklik

  const bukaModal = function (baris, nama) {
    barisTerpilih = baris;
    namaDihapus.textContent = nama;
    modalHapus.classList.remove("hidden");
    modalHapus.classList.add("flex");
    console.log("Modal hapus dibuka untuk:", nama);
  };

  const tutupModal = function () {
    modalHapus.classList.add("hidden");
    modalHapus.classList.remove("flex");
    barisTerpilih = null;
  };

  const nomorUlang = function () {
    const kolomNo = document.querySelectorAll("tbody .kolom-no");
    kolomNo.forEach(function (sel, urutan) {
      sel.textContent = urutan + 1;
    });
  };

  semuaTombolHapus.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      bukaModal(tombol.closest("tr"), tombol.dataset.nama);
    });
  });

  tombolBatal.addEventListener("click", tutupModal);

  modalHapus.addEventListener("click", function (event) {
    if (event.target === modalHapus) {
      tutupModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      tutupModal();
    }
  });

  tombolYa.addEventListener("click", function () {
    if (barisTerpilih === null) {
      return;
    }
    const nama = namaDihapus.textContent;
    barisTerpilih.remove();
    nomorUlang();
    tampilkanPesan(pesanAdmin, "Produk \"" + nama + "\" dihapus dari tampilan. (Contoh tampilan: data belum tersimpan permanen, jadi muncul lagi saat halaman dimuat ulang.)", true);
    console.log("Produk dihapus dari tampilan:", nama);
    tutupModal();
  });
}

// ---------- 4. Validasi form produk (tambah dan edit) ----------
const formProduk = document.querySelector("#form-produk");
if (formProduk) {
  const pesanForm = document.querySelector("#pesan-form");

  formProduk.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.querySelector("#nama").value.trim();
    const harga = Number(document.querySelector("#harga").value.replace(/\./g, ""));
    const stokTeks = document.querySelector("#stok").value.trim();

    if (nama === "") {
      tampilkanPesan(pesanForm, "Nama produk wajib diisi.", false);
      return;
    }
    if (Number.isNaN(harga) || harga <= 0) {
      tampilkanPesan(pesanForm, "Harga harus berupa angka lebih dari 0 (contoh: 25000).", false);
      return;
    }
    if (stokTeks === "" || Number(stokTeks) < 0) {
      tampilkanPesan(pesanForm, "Stok wajib diisi dan tidak boleh negatif.", false);
      return;
    }

    tampilkanPesan(pesanForm, "Produk \"" + nama + "\" siap disimpan. (Contoh tampilan: data belum tersimpan permanen sampai ada backend.)", true);
    console.log("Form produk valid:", nama, harga, stokTeks);
  });
}

// ---------- 5. Form kontak (halaman Kontak) ----------
const formKontak = document.querySelector("#form-kontak");
if (formKontak) {
  const inputNama = document.querySelector("#nama");
  const inputPesan = document.querySelector("#pesan");
  const penghitung = document.querySelector("#penghitung");
  const pesanKontak = document.querySelector("#pesan-kontak");

  // ===== MINI CHALLENGE: penghitung karakter =====
  const batasKarakter = 200;
  const batasPeringatan = 180;

  inputPesan.addEventListener("input", function () {
    const jumlah = inputPesan.value.length;
    penghitung.textContent = jumlah + " / " + batasKarakter + " karakter";
    penghitung.classList.toggle("text-red-500", jumlah >= batasPeringatan);
    penghitung.classList.toggle("font-bold", jumlah >= batasPeringatan);
  });
  // ===== akhir mini challenge =====

  formKontak.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = inputNama.value.trim();
    const pesan = inputPesan.value.trim();

    if (nama === "" || pesan === "") {
      tampilkanPesan(pesanKontak, "Nama dan pesan wajib diisi dulu ya.", false);
      return;
    }

    const teks = "Halo Zijah Sweet Treats, saya " + nama + ". " + pesan;
    tampilkanPesan(pesanKontak, "Membuka WhatsApp...", true);
    window.open("https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank");
  });
}
