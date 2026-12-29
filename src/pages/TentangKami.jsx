import { Link } from "react-router-dom";
import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";

// Taruh foto di folder public/tentang/
const FOTO_SAJIAN = "/tentang/sajian.webp";
const FOTO_MENATA = "/tentang/menata.webp";

const langkah = [
  ["LANGKAH 01", "Ceritakan kebutuhan", "Bagikan tanggal, lokasi, jumlah tamu, dan suasana yang Anda inginkan."],
  ["LANGKAH 02", "Pilih sajian dan tema", "Bandingkan pilihan paket, lalu tentukan apakah Anda juga membutuhkan dekorasi."],
  ["LANGKAH 03", "Konfirmasi detail", "Sepakati cakupan layanan dan jadwal agar keluarga dapat bersiap dengan tenang."],
];

const prinsip = [
  ["01 / PRIORITAS", "Utamakan yang diperlukan", "Mulai dari kebutuhan utama, lalu pertimbangkan tambahan seperti backdrop atau area foto."],
  ["02 / KOMUNIKASI", "Sepakati rinciannya", "Jumlah tamu, lokasi, dan waktu acara menjadi dasar untuk membahas cakupan layanan."],
  ["03 / SUASANA", "Buat tamu merasa nyaman", "Penataan bisa sederhana selama ruang tetap nyaman untuk menyambut tamu dan menikmati hidangan."],
];

const lingkup = [
  ["Hidangan untuk acara", "Bandingkan isi paket sesuai jumlah tamu, pilihan menu, dan cara membagikan makanan."],
  ["Dekorasi untuk ruang yang Anda punya", "Sesuaikan warna, backdrop, dan area foto dengan ukuran serta cahaya ruangan."],
  ["Rencana hari acara", "Bahas urutan persiapan, waktu penataan, dan hal yang akan diatur oleh keluarga."],
];

const sembunyikan = (e) => (e.target.style.display = "none");

function Kartu({ data }) {
  return (
    <div className="tk-tiga">
      {data.map(([label, judul, isi]) => (
        <article className="tk-kartu" key={judul}>
          <span className="tk-label">{label}</span>
          <h3>{judul}</h3>
          <p>{isi}</p>
        </article>
      ))}
    </div>
  );
}

export default function TentangKami() {
  const c = useKonten("beranda", BERANDA_AWAL);

  return (
    <main className="tk">
      <style>{css}</style>

      <section className="tk-sec tk-dua">
        <div className="tk-foto kiri">
  <img key={c.tentangFoto1} src={c.tentangFoto1 || FOTO_SAJIAN} alt="Sajian aqiqah Almeera" onError={sembunyikan} />
</div>
        <div>
          <span className="tk-label">01 / TENTANG KAMI</span>
          <h1>{c.tentangJudul || "Persiapan lebih ringan, momen lebih dekat."}</h1>
          <p>{c.tentangIsi || "Kami percaya keluarga seharusnya punya lebih banyak waktu untuk menikmati hari istimewa ini. Almeera membantu Anda memilih paket, menyiapkan sajian, dan menata ruang untuk menyambut orang-orang terdekat."}</p>
          <div className="tk-poin">
            <span>✦ Sajian aqiqah</span>
            <span>✦ Dekorasi tematik</span>
            <span>✦ Konsultasi acara</span>
          </div>
        </div>
      </section>

      <section className="tk-sec krem">
        <span className="tk-label">CARA KERJA</span>
        <h2>Dari rencana hingga hari acara</h2>
        <Kartu data={langkah} />
      </section>

      <section className="tk-sec tk-dua">
        <div>
          <span className="tk-label">YANG KAMI UTAMAKAN</span>
          <h2>Bantu menyiapkan, beri ruang untuk menikmati</h2>
          <p>Almeera membantu keluarga membahas dua kebutuhan yang sering berjalan bersamaan: sajian dan penataan ruang. Dengan rencana yang jelas, keluarga bisa memutuskan apa yang perlu disiapkan dan apa yang bisa tetap sederhana.</p>
        </div>
        <div className="tk-foto kanan">
  <img key={c.tentangFoto2} src={c.tentangFoto2 || FOTO_MENATA} alt="Menata bunga di meja acara" onError={sembunyikan} />
</div>
      </section>

      <section className="tk-sec krem">
        <span className="tk-label">PRINSIP ALMEERA</span>
        <h2>Persiapan yang mengikuti kebutuhan keluarga</h2>
        <Kartu data={prinsip} />
      </section>

      <section className="tk-sec tk-lingkup">
        <div>
          <span className="tk-label">RUANG LINGKUP</span>
          <h2>Yang bisa dibahas bersama Almeera</h2>
        </div>
        <div>
          {lingkup.map(([judul, isi], i) => (
            <div className="tk-item" key={judul}>
              <span className="tk-label">0{i + 1}</span>
              <div><h3>{judul}</h3><p>{isi}</p></div>
            </div>
          ))}
        </div>
      </section>

      {(c.tentangTambahan || []).map((b) => (
        <section className={"tk-sec" + (b.foto ? " tk-dua" : "")} key={b.id}>
          {b.foto && <div className="tk-foto kiri"><img src={b.foto} alt={b.judul} /></div>}
          <div>
            <h2>{b.judul}</h2>
            <p style={{ whiteSpace: "pre-line" }}>{b.isi}</p>
          </div>
        </section>
      ))}

      <section className="tk-sec tk-ajakan">
        <div>
          <span className="tk-label">✦ ALMEERA</span>
          <h2>Kenali pilihan untuk acara Anda</h2>
          <p>Lihat apa yang tersedia sebelum menentukan kebutuhan tambahan.</p>
        </div>
        <Link className="tk-btn" to="/packages">{c.hrTombol1} aqiqah ↗</Link>
      </section>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@400;500&display=swap");
.tk { background: #fffdfa; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.tk *, .tk *::before, .tk *::after { box-sizing: border-box; }
.tk h1, .tk h2, .tk h3 { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0; }
.tk h1 { font-size: clamp(32px, 4vw, 46px); line-height: 1.25; margin: 14px 0 18px; }
.tk h2 { font-size: clamp(26px, 3vw, 36px); line-height: 1.25; margin: 10px 0 24px; }
.tk h3 { font-size: 19px; margin: 12px 0 8px; }
.tk p { font-size: 14px; line-height: 1.7; margin: 0; }
.tk-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.tk-sec.krem { background: #f8f2ea; }
.tk-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.tk-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.tk-foto { aspect-ratio: 3 / 2; background: #eaded8; overflow: hidden; border-radius: 8px; }
.tk-foto.kiri { border-top-left-radius: 80px; }
.tk-foto.kanan { border-top-right-radius: 80px; }
.tk-foto img { width: 100%; height: 100%; object-fit: cover; }
.tk-poin { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 22px; padding-top: 14px; border-top: 1px solid #e6d9d0; font-size: 12px; color: #8e3a59; }
.tk-tiga { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.tk-kartu { background: #fffdfa; border: 1px solid #efe4da; padding: 18px; }
.tk .tk-kartu p { font-size: 12px; }
.tk-lingkup { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
.tk-item { display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; }
.tk .tk-item h3 { margin: 0 0 4px; font-size: 17px; }
.tk .tk-item p { font-size: 12px; }
.tk-ajakan { background: #33182a; color: #e9dce2; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center; }
.tk .tk-ajakan h2 { color: #fff; margin: 8px 0; }
.tk .tk-ajakan p { font-size: 12px; }
.tk .tk-ajakan .tk-label { color: #e3a9bd; }
.tk a.tk-btn { background: #fff; color: #33182a; border-radius: 4px; padding: 11px 18px; font-size: 12px; font-weight: 600; text-decoration: none; }
@media (max-width: 760px) {
  .tk-dua, .tk-tiga, .tk-lingkup { grid-template-columns: 1fr; gap: 24px; }
}
`;