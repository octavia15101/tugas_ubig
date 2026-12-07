// ===== Toggle Tema =====
const btnTema = document.querySelector('#tombol-tema');
const bodyHalaman = document.body;

if (btnTema) {
  btnTema.addEventListener('click', function() {

    // Mengaktifkan atau menonaktifkan mode gelap
    bodyHalaman.classList.toggle('gelap');

    // Mengubah tulisan tombol
    if (bodyHalaman.classList.contains('gelap')) {
      btnTema.textContent = '☀️ Mode Terang';
    } else {
      btnTema.textContent = '🌙 Mode Gelap';
    }

  });
}


// ===== Modal Kontak =====
const btnBukaModal = document.querySelector('#btnKontak');
const elemenModal = document.querySelector('#modalKontak');
const btnTutupModal = document.querySelector('#btnTutupModal');

if (btnBukaModal && elemenModal) {
  btnBukaModal.addEventListener('click', function(event) {
    event.preventDefault();
    elemenModal.classList.add('show');
  });
}

if (btnTutupModal && elemenModal) {
  btnTutupModal.addEventListener('click', function() {
    elemenModal.classList.remove('show');
  });
}