let angkaRahasia = Math.floor(Math.random() * 10) + 1;
let kesempatan = 3;

function tebakAngka() {
  let input = document.getElementById("tebakan").value;
  let pesan = document.getElementById("pesan");

  if (kesempatan > 0) {
    if (input == angkaRahasia) {
      pesan.textContent = "Selamat! Tebakan kamu benar 🎉";
      kesempatan = 0;
    } else {
      kesempatan--;
      if (kesempatan > 0) {
        pesan.textContent = `Salah! Kesempatan tersisa: ${kesempatan}`;
      } else {
        pesan.textContent = `Game over! Angka yang benar adalah ${angkaRahasia}`;
      }
    }
  } else {
    pesan.textContent = "Game sudah selesai. Refresh halaman untuk mencoba lagi.";
  }
}