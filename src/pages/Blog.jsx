import { Link } from "react-router-dom";

// Taruh foto di folder public/blog/
const artikel = [
  ["PANDUAN", "Daftar persiapan aqiqah di rumah", "Mulai dari menentukan waktu acara, mencatat jumlah tamu, hingga menyiapkan area makan.", "persiapan.webp", "#persiapan"],
  ["HIDANGAN", "Cara memilih menu untuk tamu", "Pertimbangkan selera tamu, kemasan, dan cara sajian akan dibagikan.", "menu.webp", "#tips"],
  ["DEKORASI", "Menata sudut foto di ruang kecil", "Manfaatkan cahaya alami dan satu titik fokus agar sudut foto tidak terasa penuh.", "sudut-foto.webp", "#tips"],
];

const catatan = [
  ["01 / SEBELUM MEMESAN", "Buat dua daftar tamu", "Pisahkan tamu yang diundang dari penerima nasi kotak. Gunakan perkiraan keduanya untuk membahas porsi."],
  ["02 / SEBELUM HARI ACARA", "Cek kembali tata ruang", "Tentukan posisi meja sajian, tempat duduk, area foto, dan jalur dari pintu masuk."],
  ["03 / HARI ACARA", "Bagikan tugas singkat", "Tunjuk orang yang menerima hidangan, mengarahkan tamu, dan mengingatkan waktu foto keluarga."],
];

const tips = [
  ["Cara memilih menu untuk tamu", "Mulai dengan sajian yang mudah dibagikan. Pertimbangkan lauk pendamping dan kemasan terpisah jika ada tamu yang akan membawa pulang makanan."],
  ["Menata sudut foto di ruang kecil", "Gunakan satu backdrop dan satu aksen utama. Coba ambil foto dari posisi tamu berdiri agar tahu apakah jarak pengambilan gambar sudah cukup."],
  ["Menyiapkan alur hidangan", "Siapkan tempat menerima dan menghitung kotak sebelum jam kedatangan tamu. Pisahkan hidangan untuk acara dari kotak yang akan dibagikan setelahnya."],
];

function Foto({ file, alt, kelas = "" }) {
  return (
    <div className={`bg-foto ${kelas}`}>
      <img src={`/blog/${file}`} alt={alt} onError={(e) => (e.target.style.display = "none")} />
    </div>
  );
}

export default function Blog() {
  return (
    <main className="bg">
      <style>{css}</style>

      <section className="bg-sec krem">
        <span className="bg-label">05 / BLOG</span>
        <h1>Panduan menyiapkan aqiqah</h1>
        <p>Tips memilih menu, menata ruang, dan menyiapkan hari aqiqah.</p>
        <div className="bg-tiga atas">
          {artikel.map(([label, judul, isi, foto, ke]) => (
            <article className="bg-kartu" key={judul}>
              <Foto file={foto} alt={judul} />
              <div className="bg-isi">
                <span className="bg-label">{label}</span>
                <h3>{judul}</h3>
                <p>{isi}</p>
                <a className="bg-tautan" href={ke}>Baca artikel ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sec">
        <span className="bg-label">TIPS SINGKAT</span>
        <h2>Mulai dari jumlah tamu</h2>
        <p className="bg-sempit">Buat perkiraan jumlah keluarga, tetangga, dan tamu lain sejak awal. Angka ini membantu Anda menentukan porsi hidangan dan menata ruang tanpa menunggu semua undangan dikonfirmasi.</p>
      </section>

      <section className="bg-sec bg-dua" id="persiapan">
        <div>
          <span className="bg-label">PANDUAN PILIHAN</span>
          <h2>Daftar persiapan aqiqah di rumah</h2>
          <p>Tentukan ruang utama dan waktu kedatangan tamu lebih dulu. Setelah itu, bagi tanggung jawab: siapa yang menerima hidangan, siapa yang menyambut tamu, dan siapa yang memastikan area foto sudah siap.</p>
        </div>
        <Foto file="persiapan.webp" alt="Buku catatan persiapan acara" kelas="besar" />
      </section>

      <section className="bg-sec krem">
        <span className="bg-label">CATATAN PRAKTIS</span>
        <h2>Siapkan sesuai urutan kebutuhan</h2>
        <div className="bg-tiga">
          {catatan.map(([label, judul, isi]) => (
            <article className="bg-kartu bg-isi" key={judul}>
              <span className="bg-label">{label}</span>
              <h3>{judul}</h3>
              <p>{isi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sec bg-tips" id="tips">
        <div>
          <span className="bg-label">BACAAN RINGKAS</span>
          <h2>Tips untuk hidangan dan ruang kecil</h2>
        </div>
        <div>
          {tips.map(([judul, isi], i) => (
            <div className="bg-item" key={judul}>
              <span className="bg-label">0{i + 1}</span>
              <div><h3>{judul}</h3><p>{isi}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sec bg-ajakan">
        <div>
          <span className="bg-label">✦ ALMEERA</span>
          <h2>Sudah punya gambaran acaranya?</h2>
          <p>Bandingkan pilihan paket dengan daftar persiapan Anda.</p>
        </div>
        <Link className="bg-btn" to="/packages">Jelajahi paket ↗</Link>
      </section>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@400;500&display=swap");
.bg { background: #fffdfa; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.bg *, .bg *::before, .bg *::after { box-sizing: border-box; }
.bg h1, .bg h2, .bg h3 { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0; }
.bg h1 { font-size: clamp(30px, 4vw, 42px); margin: 8px 0; }
.bg h2 { font-size: clamp(26px, 3vw, 34px); line-height: 1.25; margin: 10px 0 18px; }
.bg h3 { font-size: 17px; margin: 8px 0; }
.bg p { font-size: 13px; line-height: 1.7; margin: 0; }
.bg-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.bg-sec.krem { background: #f8f2ea; }
.bg-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.bg-sempit { max-width: 560px; }
.bg-tiga { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.bg-tiga.atas { margin-top: 28px; }
.bg-kartu { background: #fffdfa; border: 1px solid #efe4da; border-radius: 6px; overflow: hidden; }
.bg-isi { padding: 16px; }
.bg a.bg-tautan { display: inline-block; margin-top: 10px; font-size: 12px; font-weight: 600; color: #8e3a59; text-decoration: none; }
.bg-foto { aspect-ratio: 2 / 1; background: #eaded8; overflow: hidden; }
.bg-foto.besar { aspect-ratio: 3 / 2; border-radius: 8px 80px 8px 8px; }
.bg-foto img { width: 100%; height: 100%; object-fit: cover; }
.bg-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.bg-tips { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
.bg-item { display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; }
.bg .bg-item h3 { margin: 0 0 4px; }
.bg-ajakan { background: #33182a; color: #e9dce2; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center; }
.bg .bg-ajakan h2 { color: #fff; margin: 8px 0; }
.bg .bg-ajakan .bg-label { color: #e3a9bd; }
.bg a.bg-btn { background: #fff; color: #33182a; border-radius: 4px; padding: 11px 18px; font-size: 12px; font-weight: 600; text-decoration: none; }
@media (max-width: 760px) {
  .bg-tiga, .bg-dua, .bg-tips { grid-template-columns: 1fr; gap: 24px; }
}
`;