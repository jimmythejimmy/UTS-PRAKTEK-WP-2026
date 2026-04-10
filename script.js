// ================================================================
//  script.js — Nusantara Fine Dining
//  SOAL 4: Validasi Form JavaScript
//  SOAL 5: DOM Dinamis — Array of Object
// ================================================================


// ================================================================
//  LOADER
// ================================================================
(function () {
  const loader = document.getElementById('loader');
  const fill   = document.getElementById('loaderFill');
  let progress = 0;

  const interval = setInterval(function () {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      fill.style.width = '100%';
      setTimeout(function () {
        loader.classList.add('hide');
        // Trigger hero animations setelah loader selesai
        document.querySelectorAll('.anim-up').forEach(function (el, i) {
          setTimeout(function () { el.classList.add('visible'); }, i * 150);
        });
      }, 400);
    }
    fill.style.width = progress + '%';
  }, 80);
})();


// ================================================================
//  HEADER — scroll effect
// ================================================================
window.addEventListener('scroll', function () {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});


// ================================================================
//  HAMBURGER MENU (mobile)
// ================================================================
const hamburger = document.getElementById('hamburger');
const drawer    = document.getElementById('mobileDrawer');

hamburger.addEventListener('click', function () {
  hamburger.classList.toggle('open');
  drawer.classList.toggle('open');
});

function closeDrawer() {
  hamburger.classList.remove('open');
  drawer.classList.remove('open');
}


// ================================================================
//  SCROLL REVEAL — observe semua .fcard
// ================================================================
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Kartu menu
  document.querySelectorAll('.fcard').forEach(function (card, i) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease ' + (i * 0.08) + 's, transform 0.6s ease ' + (i * 0.08) + 's';
    observer.observe(card);
  });

  // Stats strip & form shell
  document.querySelectorAll('.stats-strip, .form-shell, .add-card, .s-header').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}


// ================================================================
//  SOAL 5: DATA MENU — Array of Object
// ================================================================
let menuData = [
  { id: 1, nama: 'Mie Goreng Spesial',   emoji: '🍜', harga: 28000 },
  { id: 2, nama: 'Nasi Goreng Kampung',  emoji: '🍳', harga: 22000 },
  { id: 3, nama: 'Es Teh Tarik',         emoji: '🧋', harga: 9000  },
  { id: 4, nama: 'Bakso Jumbo Sapi',     emoji: '🥣', harga: 20000 },
];
let nextId = 5;

/**
 * Render semua menu ke #menu-list menggunakan DOM manipulation
 */
function renderMenu() {
  const container = document.getElementById('menu-list');
  container.innerHTML = '';

  if (menuData.length === 0) {
    container.innerHTML =
      '<p style="color:var(--muted);font-size:0.9rem;text-align:center;width:100%;padding:1rem 0;">' +
      'Belum ada menu. Tambahkan menu di atas!</p>';
    return;
  }

  menuData.forEach(function (item) {
    const div = document.createElement('div');
    div.classList.add('dcard');
    div.setAttribute('data-id', item.id);

    div.innerHTML =
      '<span class="d-emo">' + item.emoji + '</span>' +
      '<p class="d-name">'  + escHtml(item.nama)  + '</p>' +
      '<p class="d-price">Rp ' + item.harga.toLocaleString('id-ID') + '</p>' +
      '<button class="btn-del" onclick="hapusMenu(' + item.id + ')" title="Hapus">✕</button>';

    container.appendChild(div);
  });
}

/** Tambah item ke array lalu render ulang */
function tambahMenu() {
  const inNama  = document.getElementById('in-nama');
  const inEmoji = document.getElementById('in-emoji');
  const inHarga = document.getElementById('in-harga');
  const errEl   = document.getElementById('err-din');

  const nama  = inNama.value.trim();
  const emoji = inEmoji.value.trim() || '🍽️';
  const harga = parseInt(inHarga.value);

  if (!nama) {
    showErrInline(errEl, '⚠ Nama menu tidak boleh kosong!');
    inNama.focus();
    return;
  }
  if (!harga || harga <= 0) {
    showErrInline(errEl, '⚠ Harga harus berupa angka positif!');
    inHarga.focus();
    return;
  }

  errEl.textContent = '';
  menuData.push({ id: nextId++, nama: nama, emoji: emoji, harga: harga });
  inNama.value = ''; inEmoji.value = ''; inHarga.value = '';
  renderMenu();
}

/** Hapus item berdasarkan id, tanpa reload halaman */
function hapusMenu(id) {
  menuData = menuData.filter(function (item) { return item.id !== id; });
  renderMenu();
}

function showErrInline(el, msg) {
  el.textContent = msg;
  setTimeout(function () { el.textContent = ''; }, 4000);
}

/** Escape HTML sederhana untuk mencegah XSS */
function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}


// ================================================================
//  SOAL 4: VALIDASI FORM JAVASCRIPT
// ================================================================

/** Tampilkan pesan error di bawah field & tambah class invalid */
function showErr(fieldId, errId, msg) {
  const field = document.getElementById(fieldId);
  const errEl = document.getElementById(errId);
  if (field) field.classList.add('invalid');
  if (errEl) errEl.textContent = msg;
}

/** Bersihkan semua error */
function clearErrors() {
  ['f-nama','f-email','f-pass','f-telp','f-kota'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('invalid');
  });
  ['e-nama','e-email','e-pass','e-telp','e-kota','e-gender','e-setuju'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  const suksesBox = document.getElementById('sukses-box');
  suksesBox.textContent = '';
  suksesBox.classList.remove('show');
}

/** Validasi utama — dipanggil saat tombol submit diklik */
function validasiForm() {
  clearErrors();
  let valid = true;

  // 1. Nama — field wajib tidak boleh kosong
  const nama = document.getElementById('f-nama').value.trim();
  if (nama === '') {
    showErr('f-nama', 'e-nama', '⚠ Nama lengkap wajib diisi.');
    valid = false;
  }

  // 2. Email — format email valid menggunakan regex
  const email = document.getElementById('f-email').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    showErr('f-email', 'e-email', '⚠ Email wajib diisi.');
    valid = false;
  } else if (!emailRegex.test(email)) {
    showErr('f-email', 'e-email', '⚠ Format email tidak valid. Contoh: nama@gmail.com');
    valid = false;
  }

  // 3. Password — wajib & minimal 8 karakter
  const pass = document.getElementById('f-pass').value;
  if (pass === '') {
    showErr('f-pass', 'e-pass', '⚠ Password wajib diisi.');
    valid = false;
  } else if (pass.length < 8) {
    showErr('f-pass', 'e-pass', '⚠ Password minimal 8 karakter.');
    valid = false;
  }

  // 4. Nomor telepon — angka & harus positif
  const telp = document.getElementById('f-telp').value;
  if (telp === '') {
    showErr('f-telp', 'e-telp', '⚠ Nomor telepon wajib diisi.');
    valid = false;
  } else if (parseInt(telp) <= 0) {
    showErr('f-telp', 'e-telp', '⚠ Nomor telepon harus bernilai positif.');
    valid = false;
  }

  // 5. Kota — select wajib dipilih
  const kota = document.getElementById('f-kota').value;
  if (!kota) {
    showErr('f-kota', 'e-kota', '⚠ Silakan pilih kota domisili.');
    valid = false;
  }

  // 6. Jenis kelamin — radio wajib dipilih
  const gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    document.getElementById('e-gender').textContent = '⚠ Jenis kelamin wajib dipilih.';
    valid = false;
  }

  // 7. Checkbox persetujuan
  const setuju = document.getElementById('f-setuju').checked;
  if (!setuju) {
    document.getElementById('e-setuju').textContent = '⚠ Anda harus menyetujui syarat & ketentuan.';
    valid = false;
  }

  // Jika semua valid → tampilkan pesan sukses
  if (valid) {
    const sukses = document.getElementById('sukses-box');
    sukses.textContent = '✦ Registrasi berhasil! Selamat datang, ' + nama + '. Cek email Anda untuk promo spesial.';
    sukses.classList.add('show');

    // Reset form setelah 3 detik
    setTimeout(function () {
      ['f-nama','f-email','f-pass','f-telp'].forEach(function (id) {
        document.getElementById(id).value = '';
      });
      document.getElementById('f-kota').value = '';
      document.querySelectorAll('input[name="gender"]').forEach(function (r) { r.checked = false; });
      document.getElementById('f-setuju').checked = false;
    }, 3000);
  }
}


// ================================================================
//  INISIALISASI
// ================================================================
document.addEventListener('DOMContentLoaded', function () {
  renderMenu();
});
