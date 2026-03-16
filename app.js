// latihan promise dasar
const cekLogin = new Promise((resolve, reject) => {
let login = true
if (login) {
    resolve("login berhasil")
} else {
    reject("login tidak berhasil")
}
})
cekLogin
.then(result => console.log(result))
.catch(error => console.log(error))
// latihan promise dengan setTimeout 
const ambilData = new Promise((resolve, reject) => {
    console.log("mengambil data")
    setTimeout (() => {
        resolve("Data berhasil diambil")
    }, 2000)
})
ambilData
.then(result => console.log(result))
.catch(error => console.log(error))

async function tampilkanData() {
    const data = await ambilData()
    console.log(data)
}
tampilkanData()
// // function dengan promise 
// function cekProduk (namaProduk) {
//     return new Promise ((resolve, reject) => {
//         if(namaProduk === "Laptop") {
//             resolve("Produk ada")
//         } else {
//             reject("Produk tidak ada")
//         }
//     })
// }
// cekProduk("Laptop")
// .then(result => console.log(result))
// .catch(error => console.log(error))

