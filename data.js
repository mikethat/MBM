// SEMUA ISI YANG SERING BERUBAH ADA DI SINI. Edit di GitHub, simpan, Vercel terbit otomatis.
const DATA = {
  wa: "6283877306042", waTampil: "0838 7730 6042",
  koreksiShalat: {Fajr:0, Sunrise:0, Dhuhr:0, Asr:0, Maghrib:0, Isha:0}, // menit, boleh minus
  // Urutan: Ahad, Senin, Selasa, Rabu, Kamis, Jumat, Sabtu
  subuh: ["Mozaiq Ahad Pagi","Kuliah Subuh","Kuliah Subuh","Kajian Subuh: Cahaya Iman","Kuliah Subuh","Kuliah Subuh","Kuliah Subuh"],
  maghrib: ["", "Kajian Tafsir Al-Qur'an bersama Ust. Dr. H. Yufridal Fitri Nursalam, M.Pd.", "Halaqah Tahsin Dewasa", "", "Al Kahfie Time (membaca Surah Al-Kahfi)", "Halaqah Tahsin Dewasa", "Qolbun Salim (kajian umum)"],
  kencleng: 161,
  porsi: [["Jumat Berkah","Jumat",3200],["Rabu Pagi","Rabu pagi",1000],["Sabtu Malam Ahad","Sabtu malam",1600],["Senin Malam Selasa","Senin malam",1200],["Kamis Malam Jumat","Kamis malam",600]],
  hargaPorsi: 15000,
  // Bilah donasi muncul setelah "terkumpul" diisi angka
  donasi: [{nama:"Sedekah Makan", terkumpul:null, target:114000000, per:"per bulan, estimasi"}],
  qris: "",   // mis. "img/qris.png"
  berita: [], // {judul:"", tanggal:"", isi:"", foto:"img/..."}
  galeri: []  // {foto:"img/...", ket:""}
};
