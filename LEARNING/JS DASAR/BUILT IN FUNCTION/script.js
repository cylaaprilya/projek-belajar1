// CONSOLE LOG (Untuk menampilkan output ke konsol, sangat umum dipakai saat debugging.)
console.log("Hello, world!");

//parseInt() & parseFloat() Untuk mengubah string menjadi angka.
parseInt("123");    // 123
parseInt("3.14"); // 3.14

//setTimeout() & setInterval() : Untuk menjalankan fungsi secara delay atau berulang.
setTimeout(() => {
    console.log("Run after 1 second");
  }, 1000);
  
  const intervalId = setInterval(() => {
    console.log("Runs every second");
  }, 1000);
  
  // Hentikan interval setelah 5 detik
  setTimeout(() => clearInterval(intervalId), 5000);
  