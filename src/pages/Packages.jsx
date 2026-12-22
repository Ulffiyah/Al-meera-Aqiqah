import { useState } from "react";

const WA = "https://wa.me/6282121240025";

// ===== ISI TEKSMU DI SINI =====
const pengantarJudul = "Beragam Pilihan Menu Aqiqah Untuk Anda";
const pengantarIsi = "Paket Aqiqah Almeera menyajikan beragam pilihan olahan daging & olahan tulang yang menggugah selera. Dengan harga minimalis dan beragam keuntungan. Praktis, siap saji untuk keluarga atau sebagai hantaran.";
const pengantarGambar = "menu.png"; // simpan di public/packages

const keunggulan = [
  ["Diolah Oleh Juru Masak Ahli", "Setiap masakan yang dihasilkan dapur Aqiqah Almeera diproses dan diolah oleh juru masak ahli dan profesional."],
  ["Hasil Olahan Daging Empuk", "Daging kambing/domba diolah dengan teknik yang tepat sehingga empuk dan bumbunya meresap sempurna."],
  ["Tidak Bau \"Prengus\"", "Hewan dipilih dengan baik dan diolah dengan benar, sehingga daging tidak berbau prengus."],
  ["Beragam Pilihan Menu", "Tersedia berbagai olahan daging dan tulang, seperti rendang, semur, bistik, sate, gulai, tongseng, tengkleng, dan sop."],
  ["Bersertifikat Resmi", "Aqiqah Almeera terdaftar di HKI serta tergabung dalam ASPAQIN, HPDKI, dan JULEHA, dengan juru sembelih bersertifikat."],
];

const masakJudul = "Masak Saja";
const masakIsi = "Beragam pilihan paket aqiqah dari Aqiqah Almeera, tersedia paket mulai tipe A~E, 50 porsi sampai 150 porsi olahan daging+tulang. Olahan daging dan tulang sudah kami packing sehingga praktis tinggal memasukkan ke nasi box atau untuk acara prasmanan";
const masak = [
  { nama: "Olahan Daging", gambar: "daging.jpg", isi: "Anda bisa memilih beragam pilihan menu olahan Daging seperti : Rendang, Semur, Bistik, Sate" },
  { nama: "Olahan Tulang", gambar: "tulang.jpg", isi: "Tidak hanya daging, anda juga bisa memilih menu olahan tulang seperti: Gulai, Tengkleng, Tongseng, Ataupun Sop" },
]

const lengkapJudul = "Paket Kambing+Masak+Nasi Box";
const lengkapIsi = "Paket lengkap dari Aqiqah Almeera: kambing, masakan, dan nasi box dalam satu paket. Pilih tipe Standar, Medium, Premium, atau Eksklusif sesuai kebutuhan acara Anda.";
const lengkap = [
  {
    nama: "Paket Standar",
    gambar: "paket Standar.jpg",
    termasuk: "Semua dus sudah termasuk : Dus Nasi Kotak 20×20, Nasi Putih, Kerupuk, Puding, Sendok+Tissue/Alat makan, Free Kertas Ucapan Aqiqah Berwarna.",
    tambahan: ["1 Jenis olahan daging kambing/domba (semur, bistik, rendang, sate)", "1 Jenis olahan tulang kambing/domba (Gulai, tongseng, tengleng, sop)", "1 Macam Sayur Tipe 1 (Acar)", "1 Macam Sayur Tipe 2 (Oseng Mie/Oseng Buncis)"],
  },
  {
    nama: "Paket Medium",
    gambar: "Paket Medium.jpg",
    termasuk: "Semua dus sudah termasuk : Dus Nasi Kotak 20×20, Nasi Putih, Kerupuk, Sendok+Tissue/Alat makan, Bubur Merah Putih/Puding, Free Kertas Ucapan Aqiqah Berwarna.",
    tambahan: ["1 Jenis olahan daging kambing/domba (semur, bistik, rendang, sate)", "1 Jenis olahan tulang kambing/domba (Gulai, tongseng, tengleng, sop)", "1 Macam Sayur Tipe 1 (Acar)", "1 Macam Sayur Tipe 2 (Oseng mie/Oseng buncis)", "Buah Pisang"],
  },
  {
    nama: "Paket Premium",
    gambar: "Paket Premium.jpg",
    termasuk: "Semua dus sudah termasuk : Dus Nasi Kotak 20×20, Nasi Putih, Kerupuk, Sendok+Tissue/Alat makan, Bubur Merah Putih/Puding, Free Kertas Ucapan Aqiqah Berwarna.",
    tambahan: ["1 Jenis olahan daging kambing/domba (semur, bistik, rendang, sate)", "1 Jenis olahan tulang kambing/domba (Gulai, tongseng, tengleng, sop)", "1 Macam Sayur Tipe 2 (Oseng Mie/Oseng Buncis)", "1 Macam Sayur Tipe 3 (Sosis/Balado Telor Puyuh/Balado Telor Besar)", "Buah Pisang/Jeruk"],
  },
  {
    nama: "Paket Eksklusif",
    gambar: "Paket Eksklusif.jpg",
    termasuk: "Semua dus sudah termasuk : Dus Nasi Kotak 20×20, Nasi Putih, Kerupuk, Sendok + Tissue/Alat Makan, Bubur Merah Putih/Puding, Free Kertas Ucapan Aqiqah Berwarna.",
    tambahan: ["1 Jenis olahan daging kambing/domba (semur, bistik, rendang, sate)", "1 Jenis olahan tulang kambing/domba (Gulai, tongseng, tengleng, sop)", "1 Macam Sayur Tipe 2 (Oseng Mie/Oseng Buncis)", "1 Macam Sayur Tipe 3 (Sosis/Balado Telor Puyuh/Balado Telor Besar)","Ayam Goreng/Bakar", "Buah Pisang/Jeruk"],
  },
];
// ==============================

const sembunyi = (e) => (e.target.style.display = "none");

export default function Packages() {
  const [buka, setBuka] = useState(0);

  return (
    <main className="halaman-packages">
      {/* 1. Pengantar + daftar lipat */}
      <section className="pk-pengantar">
        <img src={`/packages/${pengantarGambar}`} alt={pengantarJudul} onError={sembunyi} />
        <div>
          <h1>{pengantarJudul}</h1>
          <p>{pengantarIsi}</p>

          <div className="lipat">
            {keunggulan.map(([judul, isi], i) => (
              <div className={`lipat-item ${buka === i ? "buka" : ""}`} key={judul}>
                <button onClick={() => setBuka(buka === i ? -1 : i)}>
                  <span>{judul}</span>
                  <span className="panah-lipat">{buka === i ? "▲" : "▼"}</span>
                </button>
                {buka === i && <p>{isi}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Masak saja */}
      <section className="pk-bagian">
        <h2>{masakJudul}</h2>
        <p className="pk-isi">{masakIsi}</p>

        <div className="pk-grid dua">
          {masak.map((m) => (
            <article className="pk-kartu" key={m.nama}>
              <img src={`/packages/${m.gambar}`} alt={m.nama} onError={sembunyi} />
              <h3>{m.nama}</h3>
              <p>{m.isi}</p>
            </article>
          ))}
        </div>

        <a
          className="pk-order"
          href={`${WA}?text=${encodeURIComponent("Halo, saya mau pesan Paket Masak Saja")}`}
          target="_blank"
          rel="noreferrer"
        >
          Order Paket Masak Saja 💬
        </a>
      </section>

      {/* 3. Paket kambing + masak + nasi box */}
      <section className="pk-bagian">
        <h2>{lengkapJudul}</h2>
        <p className="pk-isi">{lengkapIsi}</p>

        <div className="pk-grid empat">
          {lengkap.map((p) => (
            <article className="pk-kartu rata" key={p.nama}>
              <img src={`/packages/${p.gambar}`} alt={p.nama} onError={sembunyi} />
              <h3>{p.nama.toUpperCase()}</h3>
              <p>{p.termasuk}</p>

              <div className="pk-tambahan">
                <strong>✔ MENU TAMBAHAN</strong>
                <ul>
                  {p.tambahan.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              <a
                className="pk-order kecil"
                href={`${WA}?text=${encodeURIComponent("Halo, saya mau pesan " + p.nama)}`}
                target="_blank"
                rel="noreferrer"
              >
                Pesan 💬
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}