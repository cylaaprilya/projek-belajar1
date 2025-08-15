/*  */
   const checkbox = document.getElementById('checkbox');
   const body = document.body;
   /*addevent listener itu interaksi crusor kita*/
   checkbox.addEventListener('change', () => {
    if (checkbox.checked) { /*ini perkondisian*/
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
    }
   });

//set default theme
body.classList.add('light-mode');
;


let tes = isNaN("apel" - 3); 
console.log(tes)

let cek = 10 === "10";
console.log(cek);



let pacar = "Sarah";
if (pacar === "Sarah") {
  console.log("Selamat, kamu jadian!");
} else {
  console.log("Gagal jadian!");
}

let lulus = true

if(lulus == false){
  console.log('Selamat Anda Lulus!')
} else {
  console.log('Anda tidak lulus')
}


let kendaraan = 'motor'

if(kendaraan){
  console.log('kamu memiliki sebuah motor')
} else {
  console.log('kamu belum memiliki motor')
}
