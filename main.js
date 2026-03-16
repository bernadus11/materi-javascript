// Soal 1 – Promise Dasar
// Buat sebuah Promise untuk mengecek status login.
// Ketentuan:
// Buat variabel statusLogin
// Jika statusLogin bernilai true, maka Promise harus menghasilkan pesan:
// Login berhasil
// Jika false, maka menghasilkan pesan:
// Login gagal
// Kemudian tampilkan hasilnya menggunakan:
// .then()
// .catch()
const statusLogin = new Promise ((resolve, reject) => {
let login = true
if(login) {
    resolve("Login berhasil")
} else {
    reject("Login gagal")
}
})
statusLogin
.then(result => console.log (result))
.catch(error => console.log(error))
// Soal 2 – Promise + setTimeout
// Buat sebuah Promise yang mensimulasikan pengambilan data dari server.
// Alur program:
// tampilkan
// Mengambil data dari server...
// gunakan setTimeout selama 2 detik
// setelah itu Promise harus menghasilkan pesan
// Data berhasil diambil
// tampilkan hasilnya menggunakan .then()
const dataServer = new Promise ((resolve, reject) => {
    console.log("mengambil data dari server")
    setTimeout (() => {
        resolve("Data berhasil diambil")
    }, 2000)
})
dataServer
.then(result => console.log(result))
.catch(error => console.log(error))
// Soal 3 – Function yang Mengembalikan Promise
// Buat sebuah function bernama:
// cekStokProduk
// Parameter:
// namaProduk
// Ketentuan:
// function harus mengembalikan Promise
// jika nama produk adalah:
// Laptop
// maka hasilnya:
// Produk tersedia
// jika bukan Laptop maka:
// Produk tidak tersedia
// Gunakan .then() dan .catch() untuk menampilkan hasilnya.
function cekstokProduk (namaProduk) {
    return new Promise ((resolve, reject) => {
        if(namaProduk === "Laptop") {
            resolve("Produk tersedia")
        } else {
            reject("Produk tidak tersedia")
        }
    })
}
cekstokProduk("Laptop")
.then(result => console.log(result))
.catch(error => console.log(error))