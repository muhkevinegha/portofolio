// Menunggu hingga seluruh dokumen HTML dimuat
document.addEventListener("DOMContentLoaded", () => {
  const btnKontak = document.getElementById("btn-kontak");

  // Menambahkan efek klik pada tombol kontak
  if (btnKontak) {
    btnKontak.addEventListener("click", () => {
      alert("Terima kasih sudah berkunjung! Silakan hubungi saya via email: email@domain.com");
    });
  }
});