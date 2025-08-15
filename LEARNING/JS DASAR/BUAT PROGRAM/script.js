var penumpang=[];
var tambahPenumpang = function(namaPenumpang, penumpang){
    //JIKA ANGKOT KOSONG
    if( penumpang.length == 0){
    //TAMBAH PENUMPANG DI AWAL ARRAY
    penumpang.push(namaPenumpang);
    //KEMBLIKAN ISI ARRAY DAN KELUAR DARI FUCNTION
    return penumpang;

} else {
    //TELUSURI SELURUH KURSI DARI AWAL
    for ( i=0; i<penumpang.length; i++){
    //JIKA ADA KURSI KOSONG
    if(penumpang[i] == undefined){
    //TAMBAH PENUMPANG DI KURSI TERSEBUT
    penumpang[i]=namaPenumpang;
    //KEMBALIKAN ISI ARRAY DAN KELUAR DARI FUNCTION
    return penumpang;
    }

    //JIKA SUDAH ADA NAMA YANG SAMA
    else if(penumpang[i] == namaPenumpang){
    //TAMPILKAN PESAN KESALAHANNYA
    console.log(namaPenumpang + ' sudah ada di dalam bus')
    //KEMBALIKAN ISI ARRAY DAN KELUAR DARI FUNCTION
    return penumpang;
}
    //JIKA SELURUH KURSI TERISI
    else if(i == penumpang.length - 1){
    //TAMBAH PENUMPANG DI AKHIR ARRAY
    penumpang.push(namaPenumpang);
    //KEMBALIKAN ISI ARRAY DAN KELUAR DARI FUNCTION
    return penumpang;
}
}
    }
}

var hapusPenumpang = function(namaPenumpang, penumpang) {

    if (penumpang.length == 0) {
        console.log('BUS NYA KOSONG!')
      
} else {
    for( var i=0; i <penumpang.length; i++) {
        if (penumpang[i] == namaPenumpang){
            penumpang[i] == undefined;
            return penumpang;
        } else if(i == penumpang.length - 1){
            console.log(namaPenumpang + ' tidak di dalam angkot')
            return penumpang;
        }
    }
    }

    return penumpang;
}