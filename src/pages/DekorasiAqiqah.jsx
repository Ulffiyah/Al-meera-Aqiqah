import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";

// Taruh foto di folder public/dekorasi/
const tema = [
  { no: "01", nama: "Sela Rona", warna: "Mawar lembut & krem", label: "MAWAR & KREM", foto: "sela-rona.webp",
    isi: "Untuk ruang dengan dinding netral. Gunakan bunga sebagai aksen, lalu biarkan kain polos menjadi latar utama." },
  { no: "02", nama: "Taman Teduh", warna: "Hijau sage & ivory", label: "SAGE & IVORY", foto: "taman-teduh.webp",
    isi: "Padukan panel hijau sage dengan unsur rotan dan tanaman untuk ruang yang mendapat cahaya alami." },
  { no: "03", nama: "Awan Pagi", warna: "Biru lembut & putih", label: "BIRU & PUTIH", foto: "awan-pagi.webp",
    isi: "Aksen awan dan panel biru lembut memberi titik fokus yang ringan di ruang bernuansa putih atau krem." },
];

const syarat = [
  "Ukuran area yang tersedia untuk backdrop",
  "Lokasi acara: di dalam atau di luar ruangan",
  "Posisi area foto, tempat duduk, dan jalur tamu",
];

const penataan = [
  ["Perhatikan cahaya pada jam acara", "Periksa arah cahaya dari jendela agar wajah tidak terlalu gelap saat difoto."],
  ["Jaga jalur tamu tetap terbuka", "Tempatkan panel dan aksesori di luar jalur masuk, area makanan, dan akses ke kursi."],
  ["Sepakati ukuran serta waktu penataan", "Bagikan foto ruang agar ukuran backdrop dan akses pemasangan bisa dibahas lebih awal."],
];

function Foto({ file, alt, kelas = "" }) {
  return (
    <div className={`dk-foto ${kelas}`}>
      <img src={`/dekorasi/${file}`} alt={alt} onError={(e) => (e.target.style.display = "none")} />
    </div>
  );
}

export default function DekorasiAqiqah() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const Tombol = () => (
    <a className="dk-btn" href={"https://wa.me/" + c.noWA} target="_blank" rel="noreferrer">Konsultasi dekorasi ↗</a>
  );

  return (
    <main className="dk">
      <style>{css}</style>

      <section className="dk-sec">
        <div className="dk-kepala">
          <div>
            <span className="dk-label">04 / DEKORASI AQIQAH</span>
            <h1>Inspirasi dekorasi aqiqah</h1>
          </div>
          <p>Tiga tema untuk menyambut si kecil dan berfoto bersama keluarga.</p>
        </div>
        <div className="dk-tiga">
          {tema.map((t) => (
            <article key={t.no}>
              <Foto file={t.foto} alt={`Dekorasi tema ${t.nama}`} />
              <div className="dk-nama"><h3>{t.nama}</h3><span className="dk-label">{t.no}</span></div>
              <p>{t.warna}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dk-sec dk-krem dk-dua">
        <div>
          <span className="dk-label">SEBELUM MENENTUKAN TEMA</span>
          <h2>Sesuaikan dengan ruang acara</h2>
          <p>Sudah punya warna favorit atau referensi dekorasi? Sertakan saat konsultasi agar lebih mudah menentukan tema.</p>
          <Tombol />
        </div>
        <ul>
          {syarat.map((s) => <li key={s}>✓ {s}</li>)}
        </ul>
      </section>

      <section className="dk-sec dk-krem dk-dua">
        <Foto file="detail-sela-rona.webp" alt="Detail bunga tema Sela Rona" kelas="detail" />
        <div>
          <span className="dk-label">DETAIL TEMA · SELA RONA</span>
          <h2>Lembut, hangat, dan mudah dipadukan</h2>
          <p>Mawar bernuansa dusty rose, kain krem, dan bunga kering memberi tekstur tanpa membuat backdrop terlalu ramai. Tempatkan aksen utama di satu sisi agar ruang untuk berfoto tetap lapang.</p>
        </div>
      </section>

      <section className="dk-sec">
        <span className="dk-label">PILIH BERDASARKAN RUANG</span>
        <h2>Tema yang sesuai dengan suasana acara</h2>
        <div className="dk-tiga">
          {tema.map((t) => (
            <article className="dk-kartu" key={t.no}>
              <span className="dk-label">{t.no} / {t.label}</span>
              <h3>{t.nama}</h3>
              <p>{t.isi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dk-sec dk-krem dk-tata">
        <div>
          <span className="dk-label">PENATAAN LOKASI</span>
          <h2>Detail yang menentukan hasil akhir</h2>
        </div>
        <div>
          {penataan.map(([judul, isi], i) => (
            <div className="dk-item" key={judul}>
              <span className="dk-label">0{i + 1}</span>
              <div><h3>{judul}</h3><p>{isi}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="dk-sec dk-ajakan">
        <div>
          <span className="dk-label">✦ ALMEERA</span>
          <h2>Sudah punya referensi dekorasi?</h2>
          <p>Bagikan foto ruangan dan warna yang Anda inginkan.</p>
        </div>
        <Tombol />
      </section>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@400;500&display=swap");
.dk { background: #fffdfa; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.dk *, .dk *::before, .dk *::after { box-sizing: border-box; }
.dk h1, .dk h2, .dk h3 { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0; }
.dk h1 { font-size: clamp(30px, 4vw, 44px); margin-top: 8px; }
.dk h2 { font-size: clamp(26px, 3vw, 34px); line-height: 1.25; margin: 10px 0 16px; }
.dk h3 { font-size: 19px; margin: 8px 0; }
.dk p { font-size: 13px; line-height: 1.7; margin: 0; }
.dk-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.dk-krem { background: #f8f2ea; }
.dk-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.dk-kepala { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.dk-kepala p { max-width: 280px; }
.dk-tiga { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.dk-foto { aspect-ratio: 10 / 7; background: #eaded8; border-radius: 6px; overflow: hidden; }
.dk-foto.detail { aspect-ratio: 3 / 2; }
.dk-foto img { width: 100%; height: 100%; object-fit: cover; }
.dk-nama { display: flex; justify-content: space-between; align-items: center; }
.dk-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.dk-dua ul { list-style: none; margin: 0; padding: 16px 20px; background: #fffdfa; border-radius: 6px; font-size: 13px; line-height: 2.2; }
.dk a.dk-btn { display: inline-block; margin-top: 16px; background: #33182a; color: #fff; border-radius: 4px; padding: 11px 18px; font-size: 12px; font-weight: 600; text-decoration: none; }
.dk-kartu { background: #f8f2ea; border: 1px solid #efe4da; padding: 18px; }
.dk-tata { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
.dk-item { display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; }
.dk .dk-item h3 { margin: 0 0 4px; font-size: 17px; }
.dk-ajakan { background: #33182a; color: #e9dce2; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center; }
.dk .dk-ajakan h2 { color: #fff; margin: 8px 0; }
.dk .dk-ajakan .dk-label { color: #e3a9bd; }
.dk .dk-ajakan a.dk-btn { background: #fff; color: #33182a; margin: 0; }
@media (max-width: 760px) {
  .dk-tiga, .dk-dua, .dk-tata { grid-template-columns: 1fr; gap: 24px; }
}
`;