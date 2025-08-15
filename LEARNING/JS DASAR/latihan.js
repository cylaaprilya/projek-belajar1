//LATIHANN TIPEE DATAAA

// pada tipe data javascript ada 6 (Number, string, Boolean, object,function,undefined)
// operator pada javascript (aritmatika, penugasan, perbandingan, logika, String, kondisional, typeof)

// prompt("masukkan nama anda"); berisi tampilan pop up yg berinteraksi dengan pengunjung

/* var usia = 18 tempat menampung data dengan alias (usia) dan hanya menyebut nama variabelnya (usia)
const c = 9 nilai nya tdk bisa berubah
let x = 4 sama kayak var bisa berubah

console.log("umur saya adalah " + usia);
console.log("tanggal lahir saya adalah " + c);
console.log("bulan lahir saya adalah " + x);

let nama = prompt("masukkan sama kamu");
alert("nama kamu adalah " + nama) */

// switch(kakakSaya) { 
//      case null : //jika nilai kakak saya null
//         kakakSaya = "tidak punya" //maka hasilnya tidak punya
//      break
//      case 1 : //jika nilai kakak saya 1
//         kakakSaya = "onican kawai" // maka hasilnya onican kawai
//      break
//      case 2 : // jika nilai kakak saya 2
//         kakakSaya = "cylayeol" // maka hasilnya cylayeol
//      break
//      default : //jika nilainya tidak ditentukan
//      kakakSaya = "ga punyaa" // maka hasilnya gapunyaa
//      break
// }

// let nama = ("muthmaaa") // tipe string
// let usia = 18 // tipe number integer
// let TinggiBadan = 149.5 // tipe data double float
// let kakakSaya = null

// let penghasilan = 50000
// let bonus = 100000
// const total = penghasilan + bonus

// nama = ("adee") // bisa dirubah 

// if (kakakSaya == null) {  //jika kakak saya = null
//      kakakSaya = "tidak ada"  //maka = tidak ada
//  } else {  //jika tidak null
//      kakakSaya = "banyak"  //maka = banyak
//  } 

// alert(`nama saya adalah ${nama}, umur saya adalah ${usia}, lalu tinggi badan saya ${TinggiBadan}, dan kakak saya adalah ${kakakSaya}`)
// alert(`penghasilan saya adalah Rp.${penghasilan}, bonus yang saya dapatkan adalah Rp.${bonus}, jadi totalnya adalah Rp.${total}`)

//LATIHANNN ARRAY GESS

// let kelasA = ["muthma", "salsa", "amel"] //dalam array harus menggunakan kurung siku
// kelasA.push("eca", "hafsya") //push untuk menambahkan data baru
// kelasA.shift() //shift untuk menghapus indeks(urutan) awal
// kelasA.pop() //pop untuk menghapus indeks akhir
// alert(kelasA)  //dalam pemrograman urutan/indeks dimulai dari angka 0 bukan 1

//FOR LOOP (MENGULANG DATA BERKALI KALI)
//TERDAPAT 3 STATEMENT

// for(let a = 0; a <=9; a = a + 1) { //jika a = 0 lalu nilai a akan berhnti jika kurang dari 9 dan nilai a + 1
//     console.log("muthmainnah")
// }

// const kelasA = ["muthma", "salsa", "eca"] 
// for (let a = 0; a < kelasA.length ; a++) { //length = jumlah data, cara bacanya nilai a dimulai dari 0,
// //  lalu nilai a di looping sebanyak data kelas A maka a +1 
//     console.log(kelasA[a]) //dsni kita ngelooping kelasA sebanyak a
// }

//parseFloat() digunakan untuk mengubah input yang berupa string menjadi angka desimal (float).
// let saldoAwal = parseFloat(prompt("Masukkan saldo awal anda"));
// let saldoBonus = parseFloat(prompt("Masukkan saldo bonus anda"));
// let totalSaldo = saldoAwal + saldoBonus;
// alert(`Jadi total saldo anda: ${totalSaldo}`);

// let nama = prompt("masukkan sama kamu");
// alert("nama kamu adalah " + nama) 

// alert('halowwww')
// var lagi = true

// while (lagi) { //pengulangan jika lagi sama dengan true atau ok
//     var nama = prompt('masukkan nama')
//     alert('halo '+ nama)

//     lagi = confirm('coba laagi?') //jika user menekan tombol oke maka ditanya lagi
// } //jika cancel maka muncul terima kasih

    // alert ('terima kasih')

    //PENGULANGAN WHILE
/*var jmlAngkot=10;
var noAngkot=1;
while(noAngkot<=jmlAngkot){
    console.log('angkot No.' + noAngkot + ' beroperasi dengan baik.');
    noAngkot++;
}*/

    //PENGULANGAN FOR
    var jmlAwal=1
    var jmlLaptop=10
for(var noLaptop=jmlAwal; noLaptop<=jmlLaptop; noLaptop++) {
        // console.log('Laptop No' + noLaptop + ' berfungsi dengan baik.')
        document.writeln('Laptop No. ' + noLaptop + ' berfungsi dengan baik.' + "<br>" );
    } 

    //PENGULANGAN DAN PERKONDISIAN
     var jmlLaptop=10
     var laptopRusak=7
   
     for(var jmlAwal = 1; jmlAwal <= jmlLaptop; jmlAwal++ ) {
        
         if( jmlAwal <= 7 && jmlAwal !==5 ) {
             console.log('laptop No.' + jmlAwal + ' tidak beroperasi')
         } else if ( jmlAwal === 5 || jmlAwal === 8 || jmlAwal === 10  ) {
            console.log('laptop No.' + jmlAwal + ' sudah bagus')
         } else {
             console.log('laptop No.' + jmlAwal + ' beroperasi')
         }
     }

    //PERKONDISIAN SWITCH
  let skor = 75;
  let nilai;

switch (skor) {
  case 100:
    nilai = "A";
    break;
  case 75:
    nilai = "B";
    break;
  case 50:
    nilai = "C";
    break;
  default:
    nilai = "Tidak diketahui";
}

console.log(`Nilai Anda: ${nilai}`);


let nil = prompt('masukkan nilai anda. Misal: A, B, C, D, E')

switch (nil) {    
  case 'A':
  case 'B':
  case 'C':
    alert('LULUS')
break;
  case 'D':
  case 'E':
    alert('TIDAK LULUS')
break;
  default:
    alert('nilai tidak valid')
}

let day = prompt('masukkan hari anda').toLowerCase();
switch(day){
  case 'senin':
    alert('Upacara dan Pelajaran Umum')
    break;
  case 'selasa':
    alert('Pelajaran IPA dan Matematika')
    break;
  case 'rabu':
    alert('Pelajaran Bahasa dan Seni')
    break;
  case 'kamis':
    alert('Praktek Lapangan')
    break;
  case 'jumat':
    alert('Kegiatan Keagamaan')
    break;
  case 'sabtu':
    alert('Ekstrakurikuler')
    break;
  case 'minggu':
    alert('Libur')
    break;
  default:
    alert('Hari Tidak Dikenali')
}

//KASIR

// 1. Minta user pilih produk
let produk = prompt("Pilih produk: Buku, Pensil, Penghapus, atau Penggaris").toLowerCase();

// 2. Minta jumlah barang
let jumlah = parseInt(prompt("Masukkan jumlah yang ingin dibeli:"));

// 3. Tentukan harga satuan berdasarkan produk
let hargaSatuan;

switch (produk) {
  case "buku":
    hargaSatuan = 20000;
    break;
  case "pensil":
    hargaSatuan = 5000;
    break;
  case "penghapus":
    hargaSatuan = 3000;
    break;
  case "penggaris":
    hargaSatuan = 7000;
    break;
  default:
    alert("Produk tidak tersedia");
    hargaSatuan = 0;
    break;
}

// 4. Hitung total harga awal
let total = hargaSatuan * jumlah;

// 5. Cek diskon
let diskon = 0;
if (total > 100000) {
  diskon = total * 0.10; // 10%
}

// 6. Hitung total setelah diskon
let totalAkhir = total - diskon;

// 7. Tampilkan hasil
alert(
  "Detail Pembelian:\n" +
  "Produk: " + produk + "\n" +
  "Jumlah: " + jumlah + "\n" +
  "Harga satuan: Rp" + hargaSatuan.toLocaleString() + "\n" +
  "Total: Rp" + total.toLocaleString() + "\n" +
  "Diskon: Rp" + diskon.toLocaleString() + "\n" +
  "Total Bayar: Rp" + totalAkhir.toLocaleString()
);


//WHILE
var nilaiAwal = 1
while (nilaiAwal <= 10){
  console.log('kamu urutan ke-' + nilaiAwal);
  nilaiAwal++
}

//DO WHILE || DIJALANKAN TERLEBIH DAHULU LALU CEK KONDISINYA, INI VER TERBALIK DARI FOR
let angka = 1;

// do...while akan menjalankan blok kode ini setidaknya sekali
do {
  console.log("Angka saat ini adalah: " + angka); // ini adalah blok kodenya

  angka++; // Menambah nilai angka agar loop bisa lanjut ke angka berikutnya
} while (angka <= 5); // Kondisi: selama angka masih kurang dari atau sama dengan 5
// walau kondisinya salah blok kodenya tetap dijalankan!!

// PENGKONDISIAN IF || DIEKSEKUSI JIKA KONDISINYA BERNILAI TRUE
let barang = ('meja')
if (barang === 'meja' ){ //INI KONDISINYA
  console.log('selamat kamu dapat ' + barang) //INI UNTUK OUTPUTNYA
} 

//PNGKONDISIAN IF ELSE || DIGUNAKAN SAAT MEMPUNYAI 2 KEMUNGKINAN 
let umur = 19;
if (umur >= 18){
  console.log('kamu sudah dewasa!!') //INI KONDISI TRUE
} else {
  console.log('kamu masih dibawah umur') //INI KONDISI FALSE
}

//PENGKONDISIAN ELSE IF || DIGUNAKAN SAAT MEMPUNYA LEBIH DARI 2 KEMUNGKINAN
let buah = 'durian'

if (buah === 'apel'){
  console.log('kamu suka apel')
} else if (buah === 'pisang'){
  console.log('kamu suka pisang')
} else if (buah ==='durian') {
  console.log('kamu suka durian')
} else if (buah === 'anggur'){
  console.log('kamu suka anggur')
} else {
  console.log('aku gak suka')
}

