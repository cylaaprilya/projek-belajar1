var buah = ['anggur' , ' apel', ' pisang']
document.getElementById('buah').innerHTML= buah[1]

//MENAMBAHKAN ARRAY
var arr = [];
arr[0]= 'meja'
arr[1]= 'kursi'
arr[2]= 'plastik'
arr[3]= 'gelang'

console.log(arr);

//MENGHAPUS ARRAY
var fruit = ['pir','semangka','durian']
fruit[1]= undefined
console.log(fruit)

//MENAMPILKAN ISI ARRAY
var my = ['derly','cyla','april','yana']

for(var i = 0; i < my.length; i++) {
    console.log('mahasiswa ke ' + (i+1) + ':' + my[i])
}

//METHOD PADA ARRAY
//1.JOIN || MENAMPILKAN ISI DATA MENJADI STRING, LALU DI RAPIHKAN
var num =['1','2','3','empat']
console.log(num.join(' - '))

//2. PUSH || MENAMBAHKAN ITEM DI AKHIR DAN BISA LEBIH DARI 1
var warna = ['ungu','pink']
warna.push('hitam','putih')
console.log(warna.join(' - '))
console.log(warna);

//3. POP || MENGHAPUS ITEM DI AKHIR
var boneka = ['lotso','barbie','baby']
boneka.pop();
console.log(boneka.join(' - '))
console.log(boneka);

//4. UNSHIFT || MENAMBAHKAN ITEM DI AWAL
var hewan =['kuda','beruang','ular']
hewan.unshift('kelinci','kucing');
console.log(hewan.join(' - '))
console.log(hewan);

//5. SHIFT || MENGHAPUS ITEM DI AWAL
var atm =['bbuku','pensil','penghapus','penggaris']
atm.shift();
console.log(atm.join(' - '))
console.log(atm);

//6. SPLICE || MENYISIPKAN ELEMEN DI TENGAH TENGAH 
//SPILCE(dari index berapa, dihapus berapa, item baru1, item baru2...)
var hobi =['menyanyi','memasak','berenang']
hobi.splice(1, 2, 'main game', 'nyari duit')
console.log(hobi.join('-'))
console.log(hobi);

//7. SLICE || MENGIRIS ELEMEN DI TENGAH, INI DIA NGECOPY JADI HARUS BUAT VARIABEL BARU
//SLICE(awal, akhir)
var hardware=['keyboard','mouse','CPU','SSD']
var hardware2=hardware.slice(1, 3);
console.log(hardware2.join('-'))
console.log(hardware2);
console.log(hardware.join('-'))
console.log(hardware);

//8. FOREACH || MENGULANG ISI ARRAY ATAU INGIN MELAKUKAN SESUATU PADA ELEMENNYA
var color=['pink','hitam','putih']

color.forEach(function(e,i){
    console.log('Warna ke ' + (i+1) + ' adalah :' + e)
})

//9. MAP || BISA MEMODIFIKASI DATANYA
var angka2 =[100,20,50]
var angka3 =angka2.map(function(a){
    return a*2;
})
console.log(angka3.join('-'))

//10. SORT || MENGURUTKAN ITEM BERDASARKAN STRING
angka2.sort(function(a,b){
    return a-b //ini biar urutannya sesuai dengan numerik
})                     
console.log(angka2.join('-'))
angka2.sort().reverse(); //GUNAKAN INI JIKA URUTANNYA INGIN TERBALIK
console.log(angka2)

var makanan =['nasi goreng','mie ayam','bakso']
makanan.sort()
console.log(makanan.join(','))

//11. FILTER || MENCARI BEBERAPA ITEM PADA ARRAY YANG DAPAT MEMENUHI KONDISI LALU MENGEMBALIKAN NILAI DENGAN ARRAY
var n = [2,4,6,8,10,20]
var n2 = n.filter(function(x){
    return x > 5
})
console.log(n2.join('-'));

//12. FIND || HANYA BISA MENAMPILKAN 1 ITEM PADA ARRAY NAMUN TIDAK MENGEMBALIKAN NILAI DENGAN ARRAY
var no = [2,4,6,8,10,20]
var no2 = no.find(function(x){
    return x > 5
})
console.log(no2);