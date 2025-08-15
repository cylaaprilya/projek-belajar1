//OBJECT || KUMPULAN NILAI YANG MEMILIKI NAMA OR ARRAY YANG SAKTI

// var mhs = {
//     //INI PROPERTI
//     nama : 'MUTHMAINNAH',
//     umur : 19,
//     pekerjaan : 'mahasiswa',
//     //INI METHOD
//     sapa : function(){
//         return 'hi, nama saya ' +  this.nama +
//         ', usia saya ' + this.umur + ' tahun,' +
//         ' saya adalah seorang ' + this.pekerjaan;
//     }
// }

// console.log(mhs)

var mahasiswa = {
    nama : 'muthmainnah',
    umur : 19,
    ips : [3.90, 4.00, 2.80],
    alamat : {
        rumah : 'BTN VILLA TAMARA 4',
        kab : 'POLEWALI MANDAR',
        provinsi: 'SULAWESI BARAT'
    }
};

//CARA MENAMPILKAN DI CONSOLOE.LOG
console.log(mahasiswa.nama)
console.log(mahasiswa.umur)
console.log(mahasiswa['ips']) //BISA MENGGUNAKAN KURUNG SIKU
console.log(mahasiswa.ips[2])
console.log(mahasiswa.alamat.rumah)
console.log(mahasiswa.alamat['kab'])
console.log(mahasiswa['alamat'].provinsi) //INI JUGA BISA DIGABUNG

document.getElementById('sapa').innerHTML = (
  '<p>Hi, nama saya ' + mahasiswa.nama + '</p>' +
  '<p>Umur saya ' + mahasiswa.umur + '</p>' +
  '<p>Alamat saya ' + mahasiswa.alamat['rumah'] + '</p>' +
  '<p>Tepatnya di KABUPATEN ' + mahasiswa.alamat.kab + '</p>' +
  '<p>Di PROVINSI ' + mahasiswa['alamat']['provinsi'] + '</p>' +
  '<p>Salam kenal ya!</p>'
);

//OBJECT LITERAL || cara paling sederhana dan langsung untuk membuat object
const orang = {
  nama: "cyla",
  sapa: function() { //FUNCTION INI METHOD 
    console.log("Halo, saya " + this.nama);
  }
};

orang.sapa();

//PENGGUNAAN THIS ||kata kunci khusus di JavaScript yang menunjuk ke objek yang sedang aktif saat ini—alias "siapa yang memanggil" kode itu.

//this hanya berfungsi di dalam object, class, atau function tertentu
//THIS CLASS
class Buah { //INI BUAT DI CONSOLE.LOG
  constructor(nama, warna) {
    this.nama = nama;
    this.warna = warna;
  }

  tampilkanConsole() {
    console.log("Buah ini adalah " + this.nama + " dengan warna " + this.warna);
  }
}

const apel = new Buah("Apel", "Merah"); 
apel.tampilkanConsole(); 
// Output di console: Buah ini adalah Apel dengan warna Merah

//INI BUAT TAMPILKAN DI BROWSER
class fruit {
  constructor(nama, warna) {
    this.nama = nama;
    this.warna = warna;
  }

  tampilkanDiBrowser() {
    document.getElementById('infoBuah').innerHTML = 
      "Buah ini adalah <b>" + this.nama + "</b> dengan warna <b>" + this.warna + "</b>.";
  }
}

const mangga = new fruit("Mangga", "Kuning");
mangga.tampilkanDiBrowser();

//EKSPERIMEN
const mobil = {
  merk: "Toyota",
  warna: "Merah",
  kecepatan: 0,
 
  jalan: function() {
    this.kecepatan += 10; //ini buat nambahin kecepatannya
    console.log("Mobil " + this.merk + " melaju dengan kecepatan " + this.kecepatan + " km/jam");
  },

  rem: function() {
    if (this.kecepatan > 0) { //ini kalau kecepatan diatas 10
      this.kecepatan -= 10; //kita kurangin buat rem
      if (this.kecepatan < 0) this.kecepatan = 0;
      console.log("Mobil " + this.merk + " berhenti di kecepatan " + this.kecepatan + " km/jam");
    } else {
      console.log("Mobil " + this.merk + " sudah berhenti.");
    }
  }
};

//nah ini hasilnya
mobil.jalan(); // Mobil Toyota melaju dengan kecepatan 10 km/jam
mobil.jalan(); // Mobil Toyota melaju dengan kecepatan 20 km/jam
mobil.rem();   // Mobil Toyota berhenti di kecepatan 10 km/jam
mobil.rem();   // Mobil Toyota berhenti di kecepatan 0 km/jam
mobil.rem();   // Mobil Toyota sudah berhenti.


//PENGGUNAAN THIS PADA OBJECT DALAM BERBAGAI CARA
//console.log(this) - ini akan menampilkan window atay object global
//this == windows - artinya this dan window itu sama
//CARA 1 - FUNCTION DECLARATION
function halo(){
  console.log(this)
  console.log('halo');
}
this.halo(); //THIS MENGEMALIKAN OBJECT GLOBAL

//CARA 2 - OBJECT LITERAL
var obj = {a : 10, nama :'cyla'}
obj.hai = function() {
  console.log(this)
  console.log('hai');
}
obj.hai(); //THIS MENGEMBALIKAN OBJECT YANG BERSANGKUTAN

//CARA 3 - CONSTRUCTOR
function hei() {
  console.log(this)
  console.log('hei');
}
var obj1 = new hei();
var obj2 = new hei();
//THIS MENGEMBALIKAN OBJECT YG BARU DIBUAT

//PERBEDAAN CARA 1-3 YAITU APA YG DIKEMBALIKAN THIS SAAT MEMANGGIL OBJECT/FUNCTION DENGAN CARA YANG BERBEDA


//LATIHAN OBJECT
