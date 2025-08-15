//VIDEO 2 || MEMBUAT OBJECT
// OBJECT LITERAL
var mahasiswa1 = {
  nama: 'Muthmainnah',
  kelas: 'TIA2',
  jurusan: 'teknik informatika'
};

var mahasiswa2 = {
  nama: 'cylaaprilya',
  kelas: 'TIB2',
  jurusan: 'teknik listrik'
};

//FUNCTION DECLARATION || CARA INI LEBIH RINGKAS YAW
function buatObjectMahasiswa(nama, kelas, jurusan) {
    var mhs = {}; //DEKLARASI OBJECTNYA
    mhs.nama = nama;
    mhs.kelas = kelas;
    mhs.jurusan = jurusan;
    return mhs;
}

var mahasiswa3 = buatObjectMahasiswa('derly','TIAC','teknik sipil')
var mahasiswa4 = buatObjectMahasiswa('yana','TIA2','teknik listrik')


//CONSTRUCTOR || MIRIP DENGAN FUNCTION TAPI LEBIH DIGUNAKAN UNTUK OBJECT

function Mahasiswa(nama, kelas, jurusan) {
    this.nama = nama;
    this.kelas = kelas;
    this.jurusan = jurusan;
}

var mahasiswa5 = new Mahasiswa('cimel', 'TIA2', 'Agribisnis')