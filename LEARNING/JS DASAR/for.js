var cars = ["BMW","Avanza","Alphard","Aghia","Lamborghini"];

let list = document.getElementById("cars");
let selectedCar = cars[4]; //hanya menampilkan mobil indeks ke 4 yg diawali dari 0

// Menampilkan data Array menggunakan Foreach
cars.forEach(function(car) { //gunakan foreach untuk menampilkan array yg lebih dari 1 data
    let li = document.createElement("li") //membuat elemen html
    li.textContent = car; //menampilkan dalam bentuk text
    list.appendChild(li); //li ditambahkan ke dalam ol
});

// Menampilkan data array Menggunakan Variabel Tunggal
let fav = document.getElementById("carsfav");
let li = document.createElement("li")
    li.textContent = selectedCar;
    fav.appendChild(li);

    // Menapilkan Data Array Menggunakan For
    let mahal = document.getElementById("carmahal");
    for (let i = 0; i < cars.length; i++) {
        if (i === 4) {
            let li = document.createElement("li");
            li.textContent = cars[i];
            mahal.appendChild(li);
        }
    }    
// document.getElementById("cars").innerHTML = tampilkan;

// document.getElementById("mobil1").innerHTML = Mobil1;
// document.getElementById("mobil2").innerHTML = Mobil2;
// document.getElementById("mobil3").innerHTML = Mobil3;
// document.getElementById("mobil4").innerHTML = Mobil4;
// document.getElementById("mobil5").innerHTML = Mobil5;

// for(var noLaptop=jmlAwal; noLaptop<=jmlLaptop; noLaptop++) {
//     // console.log('Laptop No' + noLaptop + ' berfungsi dengan baik.')
//     document.writeln('Laptop No. ' + noLaptop + ' berfungsi dengan baik.' + "<br>" );
// } 

let buah = ["apel", "jeruk", "mangga"];

for (let i = 0; i < buah.length; i++) {
  console.log(buah[i]);
}

let fruit = ["anggur", "pisang", "durian"];

for (let item of fruit) {
  console.log(item);
}
