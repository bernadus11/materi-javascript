// soal 1
const film = ["Avengers", "Spiderman", "Batman", "Joker"]
function cekFilm(judul){
    if(film.includes(judul)){
        console.log("Film ditemukan")
    }else{
        console.log("Film tidak ditemukan")
    }
}
cekFilm("Spiderman")
//  soal 2
const kota = ["Jakarta", "Semarang", "Surabaya", "Bandung"]
const cariKota = kota.indexOf("Bandung")
if (cariKota !== -1) {
    console.log(`kota ditemukan di index ke ${cariKota}`)
} else {
    console.log("kota tidak ditemukan")
}
// soal 3
const produk = ["Laptop", "Mouse", "Keyboard", "Monitor"]
function totalProduk(){
    console.log(produk.length)
}
totalProduk()
// soal 4
const angka = [5, 10, 15, 20, 25]
function angkaBesar () {
    return angka.filter(num => num > 15)
}
const hasil = angkaBesar(angka)
console.log(hasil)
// soal 5
function prosesPesanan (callback) {
console.log("Pesanan diproses")
callback()}

function selesai (){
    console.log("pesanan selesai")
}
prosesPesanan(selesai)
// soal 6
function loadingData(){
    console.log("loading...")
    setTimeout(function(){
        console.log("Data berhasil dimuat")
    },2000)
}
loadingData()
// soal 7
const passwordBenar = ["12345", "admin123", "qwerty"]
function cekPassword(password){

    if(passwordBenar.includes(password)){
        console.log("Login berhasil")
    }else{
        console.log("Password salah")
    }
}
cekPassword("12345")
// soal 8
function cekStok(stok){

    return new Promise((resolve,reject)=>{
        if(stok > 0){
            resolve("Stok tersedia")
        }else{
            reject("Stok habis")
        }

    })
}
cekStok(5)
.then(result => console.log(result))
.catch(error => console.log(error))
// soal 9 
function ambilProduk(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const data = ["Laptop","Mouse","Keyboard"]
            resolve(data)
        },2000)
    })
}
ambilProduk()
.then(data => console.log(data))
// soal 10 
const menu = ["Nasi goreng", "Mie ayam", "Bakso"]
function orderMenu(namaMenu){
    if(menu.includes(namaMenu)){
        console.log("Pesanan sedang dibuat")
    }else{
        console.log("Menu tidak tersedia")
    }
}
orderMenu("Nasi goreng")
