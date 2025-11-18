//fungsi untuk mengecek kelulusan siswa
function cekKelulusan() {
//ambil nilai dari elemen input
let nilaiInput = Number(document.getElementById("nilai").value);

//ambil hadir dari elemen input
//diubah menjadi tipe data number
let hadirInput = Number(document.getElementById("hadir").value);

// membuat variabel untuk menyimpan hasil
let hasil ="";

// validasi input kosong
if (!nilaiInput || !hadirInput) {
  //mengisi variabel hasil dengan pesan peringatan
  hasil ="⚠️ Nilai dan kehadiran harus diisi"

// menampilkan hasil ke elemen dengan id hasil
  document.getElementById("hasil").innerHTML = hasil
  return
  
}
}
