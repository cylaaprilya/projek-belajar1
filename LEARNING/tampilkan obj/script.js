// Buat objek data diri mahasiswa
var mahasiswa = {
  nama: 'Muthmainnah',
  umur: 19,
  alamat: {
    rumah: 'btn villa tamara 4',
    kab: ' Polewali Mandar',
    provinsi: ' Sulawesi Barat'
  },
  deskripsi: 'Saya adalah mahasiswa yang sedang belajar object pada javascript.'
};

// Menampilkan data dari object ke HTML

// Tampilkan nama ke elemen dengan id="nama"
document.getElementById('nama').textContent = mahasiswa.nama;

// Tampilkan umur
document.getElementById('umur').textContent = mahasiswa.umur + ' tahun';

// Tampilkan alamat lengkap
document.getElementById('alamat').textContent = 
  mahasiswa.alamat.rumah + ', Kabupaten ' + 
  mahasiswa.alamat.kab + ', ' + mahasiswa.alamat.provinsi;

// Tampilkan deskripsi
document.getElementById('tentang').textContent = mahasiswa.deskripsi;

// Fungsi yang dijalankan saat tombol diklik
function tampilkanSapaan() {
  // Mengganti isi div dengan id="sapa" menjadi kalimat sapaan
  document.getElementById('sapa').innerHTML = 
    '<p>Halo! Nama saya ' + mahasiswa.nama + '.</p>' +
    '<p>Umur saya ' + mahasiswa.umur + ' tahun.</p>' +
    '<p>Salam kenal yaa! 🤗</p>';
}
