// menangkap pilihan player
var player = prompt('pilih: gajah, semut, orang');

//menangkap pilihan komputer dan membangkitkan bilangan random
var comp = Math.random

if(comp < 0.34) {
    comp = 'gajah'
} else if(comp >= 0.34 && comp <= 0.67) {
    comp = 'orang'
} else {
    comp = 'semut'
}

var hasil ='';

//menentukan rules
 
if(player == comp) {
    hasil = 'SERI'
} else if (player == 'gajah') {
//     if (comp == 'orang') { 
//         hasil = 'KAMU MENANG!'   //PAKAI CARA INI BISA JUGA CUMAN LEBIH RIBET
//     } else {
//         hasil = 'KAMU KALAH'
//     }
// 
 //KITA PAKAI CARA KONDISIONAL
hasil = (comp == 'orang') ? 'MENANG!' : 'KALAH!'; 
} else if (player == 'orang') {
    hasil = ( comp == 'gajah') ? 'KALAH!' : 'MENANG!';
} else if (player == 'semut') {
    hasil = (comp == 'orang') ? 'MENANG!' : 'KALAH!';
} else {
    alert('masukkan pilihan yang sesuai')
}

//tampilkan hasilnya
alert('kamu memilih: ' + player + ' dan komputer memilih: ' + comp + 
    ' Maka hasilnya: kamu ' + hasil  );

alert('terima kasih sudah bermain')