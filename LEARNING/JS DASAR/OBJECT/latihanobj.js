const daftarbuku = [
    {
        judul: 'Laut Bercerita',
        penulis: 'Leila S. Chudori',
        tahunterbit: 2017,
        genre:['Fiksi','Sejarah'],
        penerbit: {
            nama:'Kepustakaan Populer Gramedia',
            kota:'Jakarta'
        }
    },
    {
        judul: 'Filosofi Teras',
        penulis: 'Henry Manampiring',
        tahunterbit: 2018,
        genre:['Non-Fiksi', 'Pengembangan Diri'],
        penerbit : {
            nama:'Kompas',
            kota:'Jakarta'
        }
    },
    {
        judul:'Bumi Manusia',
        penulis:'Pramoedya Ananta Toer',
        tahunterbit:1980,
        genre:['Fiksi','Sejarah'],
        penerbit: {
            nama: 'Hasta Mitra',
            kota: 'Jakarta'
        }
    }
];

// Variabel 'output' digunakan untuk menampung string HTML yang nanti akan dimasukkan ke halaman
let output = '';

// Perulangan 'for...of' untuk mengambil setiap elemen (buku) di dalam array 'daftarbuku'
for (let buku of daftarbuku) {

    // Menambahkan (concatenate) string HTML ke variabel 'output'
    // Gunakan backtick `` untuk membuat template literal, sehingga kita bisa menyisipkan data dengan ${}
    // Class pada elemen HTML disesuaikan dengan CSS agar styling otomatis diterapkan
    output += `
    <div class="book-card"> <!-- Kotak/card untuk setiap buku -->
      <h3 class="book-title">${buku.judul}</h3> <!-- Judul buku -->
      <p class="book-author">Penulis: ${buku.penulis}</p> <!-- Nama penulis -->
      <p class="book-year">Tahun Terbit: ${buku.tahunterbit}</p> <!-- Tahun terbit -->
      <p>Genre: ${buku.genre.join(', ')}</p> <!-- Menggabungkan array genre jadi string dipisahkan koma -->
      <p>Penerbit: ${buku.penerbit.nama}, ${buku.penerbit.kota}</p> <!-- Nama & kota penerbit -->
    </div>
`;
}

// Memasukkan seluruh string HTML yang ada di 'output' ke dalam elemen dengan id "data"
document.getElementById('data').innerHTML = output;
