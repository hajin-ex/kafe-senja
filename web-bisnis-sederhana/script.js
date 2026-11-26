/* ==========================================================
   KOPI SENJA - script.js
   ========================================================== */

// ---------- 1. PROMO BERGILIR ----------
const tombolPromo = document.getElementById('tombol-promo');
const infoPromo = document.getElementById('info-promo');

const daftarPromo = [
    'Promo Hari Ini: Diskon 15% untuk pembelian 2 gelas Kopi Susu Gula Aren sebelum jam 11.00 WIB!',
    'Paket Pagi: Croissant Mentega + Americano Hangat hanya Rp38.000 (berlaku 07.00–10.00 WIB).',
    'Member Senja: Beli 5 minuman, gratis 1 minuman favoritmu. Tunjukkan kartu member di kasir.',
    'Bonus Akhir Pekan: Gratis topping boba untuk setiap Matcha Latte di hari Sabtu dan Minggu.'
];

let indeksPromo = -1;

tombolPromo.addEventListener('click', function () {
    indeksPromo = (indeksPromo + 1) % daftarPromo.length;

    // Reset animasi agar efek muncul ulang setiap kali tombol diklik
    infoPromo.classList.remove('tampil');
    void infoPromo.offsetWidth;

    infoPromo.textContent = daftarPromo[indeksPromo];
    infoPromo.classList.add('tampil');

    tombolPromo.textContent = indeksPromo === daftarPromo.length - 1
        ? 'Ulangi dari Awal'
        : 'Lihat Promo Lainnya';
});

// ---------- 2. FILTER KATEGORI MENU ----------
const tabMenu = document.querySelectorAll('.tab');
const kartuMenu = document.querySelectorAll('.kartu-menu');

tabMenu.forEach(function (tab) {
    tab.addEventListener('click', function () {
        tabMenu.forEach(function (t) {
            t.classList.remove('aktif');
            t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('aktif');
        tab.setAttribute('aria-selected', 'true');

        const pilihan = tab.dataset.filter;

        kartuMenu.forEach(function (kartu) {
            const cocok = pilihan === 'semua' || kartu.dataset.kategori === pilihan;
            kartu.classList.toggle('sembunyi', !cocok);

            if (cocok) {
                // Jalankan ulang animasi muncul untuk kartu yang tampil
                kartu.classList.remove('muncul-filter');
                void kartu.offsetWidth;
                kartu.classList.add('muncul-filter');
            }
        });
    });
});

// ---------- 3. STATUS BUKA / TUTUP ----------
const statusBuka = document.getElementById('status-buka');
const jamSekarang = new Date().getHours();
const sedangBuka = jamSekarang >= 7 && jamSekarang < 21;

statusBuka.textContent = sedangBuka ? 'Sedang Buka' : 'Tutup Sementara';
statusBuka.classList.add(sedangBuka ? 'buka' : 'tutup');

// ---------- 4. MENU HAMBURGER (HP) ----------
const tombolMenu = document.getElementById('tombol-menu');
const navLinks = document.getElementById('nav-links');

tombolMenu.addEventListener('click', function () {
    const terbuka = navLinks.classList.toggle('buka');
    tombolMenu.classList.toggle('aktif', terbuka);
    tombolMenu.setAttribute('aria-expanded', String(terbuka));
});

// Tutup menu HP setelah salah satu tautan diklik
navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('buka');
        tombolMenu.classList.remove('aktif');
        tombolMenu.setAttribute('aria-expanded', 'false');
    });
});

// ---------- 5. BAYANGAN NAVBAR SAAT SCROLL ----------
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
    navbar.classList.toggle('scroll', window.scrollY > 40);
});

// ---------- 6. ANIMASI MUNCUL SAAT SCROLL ----------
const pengamat = new IntersectionObserver(function (entri) {
    entri.forEach(function (item) {
        if (item.isIntersecting) {
            item.target.classList.add('terlihat');
            pengamat.unobserve(item.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(function (el) {
    pengamat.observe(el);
});