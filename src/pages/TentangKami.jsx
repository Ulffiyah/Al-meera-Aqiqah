import { useState } from "react";
// ===== ISI TEKSMU DI SINI =====
const judul = "Tentang Kami Sebagai Lembaga Penyedia Jasa Aqiqah dan Catering";

const profil = [
  "Kami adalah lembaga penyedia layanan jasa aqiqah dan catering yang memulai usaha ini pada tahun 2016. Usaha kami berawal dari peternakan sapi pada tahun 2011, lalu berlanjut ke peternakan kambing dan domba pada tahun 2015, hingga akhirnya membuka layanan jasa aqiqah dan catering pada tahun 2016. Sebagai perintis usaha aqiqah yang berasal dari dunia peternakan, kami menyadari banyak tantangan di dunia kuliner, terutama jasa aqiqah dan catering. Namun hal itu tidak menyurutkan langkah kami untuk terus melakukan perbaikan dan inovasi demi meningkatkan layanan kepada para pelanggan.",
  "Brand awal usaha peternakan kami adalah UD Marga Jaya, yang beralamat di Dusun Sidomanis, Desa Tritih Wetan, Kecamatan Jeruklegi, Cilacap. Sebagai perusahaan peternakan yang memasok kebutuhan hewan ternak, khususnya sapi, selama beberapa tahun, Alhamdulillah kami dipercaya oleh beberapa perusahaan besar di Cilacap, seperti RSIFC (Rumah Sakit Islam Fatimah Cilacap), Holcim, PT Jembar Jaya, PT RBM, KOPAMA, KIC (Kawasan Industri Cilacap), SMP Muhammadiyah, WIKA, LAZC, serta masjid dan musala di daerah Cilacap.",
  "Pada tahun 2015 kami mulai melirik usaha di bidang peternakan ruminansia kecil, yaitu kambing dan domba. Di tahun yang sama, salah satu yayasan sosial besar di Cilacap, yaitu Yayasan Gerak Sedekah Cilacap, mengadakan program menarik berupa wakaf kambing produktif yang bertajuk Amazing Wakaf Kampung Domba GSC. Alhamdulillah, UD Marga Jaya dipercaya mengelola program wakaf ini selama beberapa tahun.",
];

const pengantarAsosiasi = "Aqiqah Almeera tergabung dalam berbagai asosiasi atau organisasi agar terus berinovasi dan meningkatkan keterampilan demi masa depan yang lebih baik. Asosiasi tersebut di antaranya:";

// logo: nama file di folder public/asosiasi
const asosiasi = [
  { nama: "HPDKI (Himpunan Peternak Domba Kambing Indonesia)", logo: "logo-hpdki-png.webp", isi: "Alhamdulillah, sejak meniti usaha di bidang peternakan ruminansia kecil ini, kami sudah tergabung di asosiasi peternak Himpunan Peternak Domba Kambing Indonesia (HPDKI). Asosiasi ini adalah satu-satunya asosiasi yang diakui secara resmi oleh pemerintah. Bukan berarti asosiasi lainnya tidak diakui, namun diperlukan satu asosiasi sebagai penyambung lidah atau penyambung informasi antara pemerintah dengan masyarakat. Karena itu dipilihlah HPDKI sebagai pusat informasi yang bisa diakses secara umum dan sebagai mitra pemerintah, yang nantinya digunakan untuk kolaborasi resmi dan legal antara pemerintah dan masyarakat luas. Asosiasi-asosiasi lain yang bergerak di bidang yang sama, yaitu peternakan ruminansia kecil khususnya domba dan kambing, secara organisasi menginduk ke HPDKI." },
  { nama: "ASPAQIN (Asosiasi Pengusaha Aqiqah Indonesia)", logo: "logo-aspaqin-aqiqahcilacap.com_.webp", isi: "ASPAQIN adalah induk organisasi aqiqah di Indonesia yang sejak beberapa tahun lalu rutin mengadakan silaturahmi nasional di berbagai kota, seperti Malang, Yogyakarta, Bandung, dan Tangerang pada tahun 2021. Dengan tajuk “Bersinergi Memberi Kontribusi untuk Negeri”, ASPAQIN terus berupaya menguatkan sesama anggotanya melalui event peningkatan keterampilan dan networking di berbagai daerah, yang struktur kepengurusannya sudah terbentuk mulai dari DPP, DPW, hingga DPD. Setiap anggota menyadari bahwa dengan terus belajar, berbagi, dan bersinergi, mereka mampu mendobrak perekonomian, di mana UMKM adalah salah satu bidang usaha yang “tahan banting” dan menjadi sokoguru perekonomian di Indonesia. Alhamdulillah, kami sudah tergabung dalam asosiasi ini dengan nomor registrasi 05-19-0047 dan menjadi salah satu pengurus di wilayah Jawa Tengah." },
  { nama: "JULEHA (Juru Sembelih Halal)", logo: "logo-juleha-aqiqah-almeera.webp", isi: "Kami juga tergabung dalam asosiasi lain yang berhubungan dengan aqiqah, yaitu JULEHA (Juru Sembelih Halal). Sebagai usaha yang berhubungan dengan hewan dan penyembelihan, sudah tentu hasil sembelihan yang halal dan thayyib adalah hal yang wajib kami penuhi sebelum daging diolah menjadi berbagai macam masakan paket aqiqah. Kami juga memiliki sertifikat uji kompetensi standar BNSP (Badan Nasional Sertifikasi Profesi) yang membahas tata cara perlakuan hewan yang baik sebelum disembelih, standar peralatan penyembelihan, serta tata cara penyembelihan sesuai syariat Islam. Dengan begitu, pelanggan Aqiqah Almeera dapat merasa aman, nyaman, dan tenang karena masakan berasal dari daging hasil sembelihan yang sudah melalui tahapan dan proses yang baik, serta tentunya halal, sebelum dikonsumsi." },
];
// ==============================

// ===== BAGIAN TAMBAHAN (ubah sesuai kebutuhan) =====
const visi = "Menjadi lembaga penyedia layanan aqiqah dan catering yang amanah, halal, dan dipercaya keluarga muslim di Cilacap dan sekitarnya.";

const misi = [
  "Menyediakan hewan aqiqah yang sehat, layak sembelih, dan sesuai ketentuan syariat.",
  "Menjamin proses penyembelihan yang halal dan thayyib oleh juru sembelih bersertifikat.",
  "Mengolah masakan aqiqah dengan rasa terbaik, higienis, dan dikemas rapi.",
  "Memberikan pelayanan yang ramah, transparan, dan tepat waktu sampai ke rumah pelanggan.",
  "Terus belajar dan berinovasi bersama asosiasi demi meningkatkan kualitas layanan.",
];

const keunggulanKami = [
  ["Dijamin Halal", "Disembelih sesuai syariat oleh juru sembelih bersertifikat."],
  ["Hewan Sehat", "Berasal dari peternakan sendiri dan dipilih sesuai ketentuan aqiqah."],
  ["Sesuai Syariat", "Jumlah dan kondisi hewan disesuaikan dengan ketentuan aqiqah."],
  ["Antar Sampai Rumah", "Pesanan diantar ke lokasi Ayah Bunda di wilayah layanan kami."],
  ["Ada Dokumentasi", "Tersedia dokumentasi foto dan video proses aqiqah."],
  ["Terdaftar Resmi", "Tergabung dalam HPDKI, ASPAQIN, dan JULEHA."],
];

const alamat = "Dusun Sidomanis, Desa Tritih Wetan, Kecamatan Jeruklegi, Cilacap";
const jamBuka = [
  ["Senin - Sabtu", "07.00 - 21.00 WIB"],
  ["Minggu", "Tutup"],
];

// Foto simpan di public/proses/
const fotoProses = [
  { nama: "Kandang", foto: "kandang.jpg", emoji: "🐐" },
  { nama: "Penyembelihan", foto: "sembelih.jpg", emoji: "🔪" },
  { nama: "Dapur", foto: "dapur.jpg", emoji: "🍳" },
];

const linkWA =
  "https://wa.me/6282121240025?text=" +
  encodeURIComponent("Assalamu'alaikum, saya ingin bertanya tentang paket aqiqah Almeera.");

function FotoProses({ src, alt, emoji }) {
  const [gagal, setGagal] = useState(false);
  return (
    <div className="tk-foto">
      {gagal ? <span>{emoji}</span> : <img src={src} alt={alt} onError={() => setGagal(true)} />}
    </div>
  );
}
// ==============================

export default function TentangKami() {
  return (
    <main className="halaman-tentang">
      <h1 className="judul-besar">{judul}</h1>

      <section className="profil">
        <img src="/Logo-Aqiqah-Almeera.png" alt="Logo Almeera" className="logo-samping" />
        <div>
          {profil.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="asosiasi">
        <h2>ASOSIASI</h2>
        <p>{pengantarAsosiasi}</p>

        {asosiasi.map((a, i) => (
          <article className="item-asosiasi" key={a.nama}>
            <h3>{i + 1}. {a.nama}</h3>
            <div className="baris">
              <img
                src={`/asosiasi/${a.logo}`}
                alt={`Logo ${a.nama}`}
                className="logo-samping"
                onError={(e) => (e.target.style.display = "none")}
              />
              <p>{a.isi}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Visi & Misi */}
      <section className="tk-bagian">
        <h2 className="tk-judul">VISI &amp; MISI</h2>
        <div className="tk-visimisi">
          <div className="tk-visi">
            <h3>Visi</h3>
            <p>{visi}</p>
          </div>
          <div className="tk-misi">
            <h3>Misi</h3>
            <ul>
              {misi.map((m) => (
                <li key={m}><span>✓</span>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Kenapa memilih kami */}
      <section className="tk-bagian">
        <h2 className="tk-judul">KENAPA MEMILIH KAMI?</h2>
        <div className="tk-grid">
          {keunggulanKami.map(([j, i]) => (
            <article className="tk-kartu" key={j}>
              <span className="tk-centang">✓</span>
              <h3>{j}</h3>
              <p>{i}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Foto proses */}
      <section className="tk-bagian">
        <h2 className="tk-judul">PROSES KAMI</h2>
        <div className="tk-grid">
          {fotoProses.map((f) => (
            <figure className="tk-figure" key={f.nama}>
              <FotoProses src={`/proses/${f.foto}`} alt={f.nama} emoji={f.emoji} />
              <figcaption>{f.nama}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Lokasi & jam */}
      <section className="tk-bagian">
        <h2 className="tk-judul">LOKASI &amp; JAM OPERASIONAL</h2>
        <div className="tk-lokasi">
          <div className="tk-info">
            <h3>Alamat</h3>
            <p>{alamat}</p>
            <h3>Jam Operasional</h3>
            <ul>
              {jamBuka.map(([hari, jam]) => (
                <li key={hari}><strong>{hari}</strong><span>{jam}</span></li>
              ))}
            </ul>
          </div>
          <iframe
            title="Lokasi Aqiqah Almeera"
            src="https://www.google.com/maps?q=-7.6998756,109.0210682&z=16&output=embed"
            loading="lazy"
          />
        </div>
      </section>

      {/* Ajakan WhatsApp */}
      <section className="tk-cta">
        <h2>Siap Aqiqah Bersama Kami?</h2>
        <p>Konsultasikan kebutuhan aqiqah buah hati Anda, kami siap membantu.</p>
        <a href={linkWA} target="_blank" rel="noreferrer">💬 Chat WhatsApp</a>
      </section>
    </main>
  );
}