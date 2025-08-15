// FUNCTION DECLARATION : Bisa dipanggil sebelum atau sesudah deklarasi karena dihoist.
function penjumlahan(a, b) {
    var total = a + b;
    return total;
}
let result = penjumlahan(4, 3);
document.getElementById("dec").innerHTML = result;

// FUNCTION EXPRESSION : Harus dideklarasikan dulu sebelum dipanggil
let jumlah = function(a, b) {
    return a + b;
};
let penjumlahan2 = jumlah(6, 7);  // Panggil function setelah didefinisikan
document.getElementById("ex").innerHTML = penjumlahan2;

//MEMANGGIL ATAU MENJALANKAN FUNCTION
alert(penjumlahan(5, 9)) //nah function penjumlahan dan jumlah ini bisa digunakan berkali kali ya
alert(penjumlahan(5, 5))
alert(penjumlahan(5, 4))

//MENJUMLAHKAN VOLUME KUBUS
function menjumlahkanDuaKubus(a, b) { //JIKA PARAMETER < ARGUMENT || JIKA SEBALIKNYA PARAMETER DI ISI DENGAN NILAI UNDEFINED
    var volumA;
    var volumB;
    var total;

    volumA = a * a * a;
    volumB = b * b * b;
    total = volumA + volumB
    return total;
}

let total = menjumlahkanDuaKubus(4, 9); // MAKA ARGUMENT KELEBIHANNYA DIABAIKAN
document.querySelector("#total").innerText = total;

//PENGGUNAAN 2 FUNCTION
function tambah(a, b){
    return a + b;
}

function kali(a, b){
    return a * b;
}

var hasil= kali(tambah(4, 3), tambah(5, 9));
document.querySelector(".func").innerText=hasil;

//VARIABEL ARGUMENTS ||  konsep di mana sebuah fungsi bisa menerima 
function jumlahSemua() { // jumlah argumen yang tidak pasti — bisa 0, 2, atau lebih
    let total = 0; 
    for (let i = 0; i < arguments.length; i++) {
      total += arguments[i];
    }
    return total;
  }
  
  document.querySelector(".arguments").innerText=(jumlahSemua(1, 2, 3, 4)); // INI HASILNYA 10
  //jadi lebih jelasnya tuh arguments ini merupakan argumen yg tidak memiliki variabel || (a,b)
  //di dalam parameter, dan itu digunakan kalau kita gatau berapa variabel yg diisi sama user

  //VERSI NAMA NIH
  function gabungNama(...nama) {
    return nama.join(" "); //menggabungkan elemen-elemen dalam array menjadi satu string, dengan spasi (" ") sebagai pemisah
  }
  
  document.querySelector(".nama").innerText=(gabungNama("derlya", "april", "yana")); 
  

//REFACTORING || INI GUNANYA BIAR KODE LEBIH RAPIH, BERSIH, DAN MUDAH DIBACA TANPA MENGUBAH FUNGSIONALITASNYA

//SEBELUM
let panjang = 5;
let lebar = 3;
let luas = panjang * lebar;
console.log('BEFORE REFACTORING')
console.log("Luas: " + luas);

let tinggi = 4;
let volume = panjang * lebar * tinggi;
console.log("Volume: " + volume);

//SESUDAH
function hitungLuas(panjang, lebar) {
    return panjang * lebar;
  }
  
  function hitungVolume(panjang, lebar, tinggi) {
    return hitungLuas(panjang, lebar) * tinggi;
  }
  
  console.log('AFTER REFACTORING')
  console.log("Luas:", hitungLuas(5, 3));
  console.log("Volume:", hitungVolume(5, 3, 4));

  //LATIHANN REFACTORING
  function printUserInfo(name, age, city) {
    console.log("Name: " + name);
    console.log("Age: " + age);
    console.log("City: " + city);
}

function printUserInfo1() {
    let name = "Budi";
    let age = 25;
    let city = "Jakarta";
    console.log("Name: " + name);
    console.log("Age: " + age);
    console.log("City: " + city);
}

function printUserInfo2() {
    let name = "Sari";
    let age = 30;
    let city = "Bandung";
    console.log("Name: " + name);
    console.log("Age: " + age);
    console.log("City: " + city);
}

printUserInfo1();
printUserInfo2();

//ANSWER FROM ME
function info2(nama, umur, alamat){
  console.log('nama: ' + nama)
  console.log('umur: ' + umur)
  console.log('alamat: ' + alamat)
} 

info2('muthma', 19, 'polman' );
info2('salsa ', 19 ,'wono' )

//LEBIH FLEKSIBEL
function info(data) { //DATA ITU KESELURUHAN OBJECT 
  for (let key in data) { //NAH KEY ITU LABEL ATAU NAMA PROPERTI || NAMA,UMUR DLL
    console.log(key + ": " + data[key]); //PROPERTINYA YA || MUTHMA,19 DLL
  }
}

info({ nama: "muthma", umur: 25, alamat: "polman" }); // NAH INI KESELURUHANNYA DATA
info({ nama: "salsa", umur: 19, alamat: "wono" });

//VARIABLE SCOPE || GLOBAL SCOPE, LOCAL SCOPE, BLOCK SCOPE
var y = 1; //contoh 1

function tes() {
  var y = 2 //terus kalau dsini GA PAKAI VAR lalu console nya diluar blok yg tampil adalah baris ini
  console.log(window.y) // jadi kalau make window itu pakai yg global scope
}

 tes();

//contoh 2
var z = 2;

function ts(z){
  console.log(z)  
}

ts(6); // variabel lokal
console.log(z) // variabel global

//REKURSIF || FUNGSI YG MEMANGGIL DIRINYA SENDIRI

function hitungMundur(n){
  if(n === 0) return; //ini BASE CASE || kondisi akhir yg dari rekursif atau yg mengentikan rekursif
  console.log(n)
  return hitungMundur(n-1)
}

hitungMundur(5)

//VER FIBONACCI ||  penjumlahan dari dua angka sebelumnya,
function fibonacci(m) {
  if (m <= 1) {
    return m; // Nilai dasar: Fibonacci ke-0 adalah 0, Fibonacci ke-1 adalah 1
  } else {
    return fibonacci(m - 1) + fibonacci(m - 2); // Rekursif: Jumlahkan nilai-nilai sebelumnya
  }
}

// Contoh penggunaan:
console.log(fibonacci(6)); // Output: 8 (Fibonacci ke-6)
console.log(fibonacci(10)); // Output: 55 (Fibonacci ke-10)

//LATIHAN ARROW FUNCTION
const kali = (a, b) => a * b;
console.log(kali(5, 5))

const jmlh = (a, b, c) => a + b + c;
console.log(jmlh(4, 3, 2))

const bagi = (a, b, c, d) => a / b / c / d;
console.log(bagi(5, 4, 3, 2))

const kurang = (a, b, c, d, e) => a - b - c - d - e;
console.log(kurang(9, 8, 6, 5, 4))