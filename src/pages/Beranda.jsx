import TestimoniBeranda from "../components/TestimoniBeranda";
import { Link } from "react-router-dom";
import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";

// Taruh foto dekorasi di public/beranda/dekorasi.webp
const FOTO_DEKOR = "/beranda/dekorasi.webp";

const layanan = [
  ["01 / HIDANGAN", "Paket aqiqah", "Bandingkan pilihan sajian untuk syukuran kecil hingga jamuan keluarga.", "Lihat paket", "/packages"],
  ["02 / SUASANA", "Dekorasi aqiqah", "Temukan tema dan palet warna untuk menyambut si kecil.", "Lihat tema", "/dekorasi-aqiqah"],
  ["03 / PERSIAPAN", "Konsultasi acara", "Ceritakan rencana Anda, mulai dari tanggal hingga jumlah tamu.", "Hubungi Almeera", null],
];

const keputusan = [
  ["01 / TAMU", "Siapa yang akan hadir?", "Pisahkan perkiraan tamu yang hadir dari keluarga atau tetangga yang akan menerima nasi kotak."],
  ["02 / SAJIAN", "Bagaimana hidangan dibagikan?", "Tentukan apakah sajian akan dinikmati di tempat, dibawa pulang, atau dibagikan setelah acara."],
  ["03 / RUANG", "Berapa luas area yang tersedia?", "Sisakan jalur untuk tamu, tempat meletakkan makanan, dan sudut yang nyaman untuk berfoto."],
];

const bacaan = [
  ["Daftar persiapan aqiqah di rumah", "Mulai dari jadwal, jumlah tamu, hingga pembagian tugas untuk keluarga."],
  ["Cara memilih menu untuk tamu", "Pertimbangkan selera tamu, cara penyajian, dan kebutuhan kemasan."],
  ["Menata sudut foto di ruang kecil", "Pilih satu titik fokus dan manfaatkan cahaya alami yang tersedia."],
];

const sembunyikan = (e) => (e.target.style.display = "none");

export default function Beranda() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const wa = "https://wa.me/" + c.noWA;

  return (
    <main className="bd">
      <style>{css}</style>

      <section className="bd-sec bd-dua bd-hero">
        <div>
          <span className="bd-label">✦ {c.hrLabel}</span>
          <h1>{c.hrBaris1}<br /><em>{c.hrBaris2}</em></h1>
          <p>{c.hrIsi}</p>
          <div className="bd-baris">
            <Link className="bd-btn" to="/packages">{c.hrTombol1} ↗</Link>
            <Link className="bd-btn garis" to="/dekorasi-aqiqah">{c.hrTombol2}</Link>
          </div>
        </div>
        <figure>
        <div className="bd-lengkung"><img key={c.hrFoto} src={c.hrFoto} alt="Bayi dalam dekapan ibu" onError={sembunyikan} /></div>
          <figcaption><span>{c.hrKet1}</span><span>{c.hrKet2}</span></figcaption>
        </figure>
      </section>

      <section className="bd-sec putih">
        <span className="bd-label">LAYANAN ALMEERA</span>
        <h2>Apa yang bisa Almeera bantu?</h2>
        <div className="bd-tiga">
          {layanan.map(([label, judul, isi, tombol, ke]) => (
            <article className="bd-kartu" key={judul}>
              <span className="bd-label">{label}</span>
              <h3>{judul}</h3>
              <p>{isi}</p>
              {ke ? (
                <Link className="bd-tautan" to={ke}>{tombol} ↗</Link>
              ) : (
                <a className="bd-tautan" href={wa} target="_blank" rel="noreferrer">{tombol} ↗</a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="bd-sec bd-dua">
        <div className="bd-dekor"><img key={c.dekorFoto || FOTO_DEKOR} src={c.dekorFoto || FOTO_DEKOR} alt="Dekorasi aqiqah bernuansa merah muda" onError={sembunyikan} /></div>
        <div>
          <span className="bd-label">INSPIRASI ACARA</span>
          <h2>Syukuran yang terasa seperti rumah</h2>
          <p>Anda tidak harus menyiapkan perayaan besar. Mulailah dari sajian untuk orang-orang terdekat, sudut foto yang hangat, dan waktu yang cukup untuk menikmati kebersamaan.</p>
          <Link className="bd-btn" to="/dekorasi-aqiqah">Lihat inspirasi dekorasi ↗</Link>
        </div>
      </section>

      <section className="bd-sec putih">
        <span className="bd-label">PERSIAPAN SINGKAT</span>
        <h2>Mulai dari tiga keputusan penting</h2>
        <div className="bd-tiga">
          {keputusan.map(([label, judul, isi]) => (
            <article className="bd-kartu" key={judul}>
              <span className="bd-label">{label}</span>
              <h3>{judul}</h3>
              <p>{isi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bd-sec bd-blog">
        <div>
          <span className="bd-label">DARI BLOG</span>
          <h2>Bacaan sebelum hari aqiqah</h2>
        </div>
        <div>
          {bacaan.map(([judul, isi], i) => (
            <Link to="/blog" className="bd-item" key={judul}>
              <span className="bd-label">0{i + 1}</span>
              <div><h3>{judul}</h3><p>{isi}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {(c.tambahan || []).map((b) => (
  <section className={"bd-sec" + (b.foto ? " bd-dua" : "")} key={b.id}>
    {b.foto && <div className="bd-dekor"><img src={b.foto} alt={b.judul} /></div>}
    <div>
      <h2>{b.judul}</h2>
      <p style={{ whiteSpace: "pre-line" }}>{b.isi}</p>
    </div>
  </section>
))}

      <section className="bd-sec bd-ajakan">
        <div>
          <span className="bd-label">✦ ALMEERA</span>
          <h2>Mulai dari rencana sederhana</h2>
          <p>Ceritakan seperti apa acara yang Anda bayangkan.</p>
        </div>
        <a className="bd-btn terang" href={wa} target="_blank" rel="noreferrer">Konsultasi acara ↗</a>
      </section>

      <TestimoniBeranda />
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap");
.bd { background: #faf6f0; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.bd *, .bd *::before, .bd *::after { box-sizing: border-box; }
.bd h1, .bd h2, .bd h3 { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0; }
.bd h1 { font-size: clamp(40px, 5.5vw, 68px); line-height: 1.15; margin: 20px 0; }
.bd h1 em { color: #8e3a59; }
.bd h2 { font-size: clamp(26px, 3vw, 36px); line-height: 1.25; margin: 10px 0 24px; }
.bd h3 { font-size: 20px; margin: 12px 0 8px; }
.bd p { font-size: 14px; line-height: 1.7; margin: 0 0 20px; }
.bd a { text-decoration: none; color: inherit; }
.bd figure { margin: 0; }
.bd-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.bd-sec.putih { background: #fffdfa; }
.bd-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #8e3a59; }
.bd-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.bd-hero p { max-width: 380px; }
.bd-baris { display: flex; flex-wrap: wrap; gap: 12px; }
.bd a.bd-btn { display: inline-block; background: #33182a; color: #fff; border: 1px solid #33182a; border-radius: 4px; padding: 11px 18px; font-size: 12px; font-weight: 600; }
.bd a.bd-btn.garis { background: transparent; color: #33182a; border-color: #d9c9c4; }
.bd a.bd-btn.terang { background: #fff; color: #33182a; border-color: #fff; }
.bd-lengkung { aspect-ratio: 6 / 5; background: #eaded8; border-radius: 180px 180px 8px 8px; overflow: hidden; }
.bd-dekor { aspect-ratio: 3 / 2; background: #eaded8; border-radius: 60px 8px 8px 8px; overflow: hidden; }
.bd-lengkung img, .bd-dekor img { width: 100%; height: 100%; object-fit: cover; }
.bd figcaption { display: flex; justify-content: space-between; margin-top: 10px; font-size: 10px; letter-spacing: 2px; }
.bd-tiga { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.bd-kartu { background: #f8f2ea; border: 1px solid #efe4da; padding: 18px; }
.bd-kartu p { font-size: 12px; margin-bottom: 10px; }
.bd a.bd-tautan { font-size: 12px; font-weight: 600; color: #8e3a59; }
.bd-blog { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
.bd a.bd-item { display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; }
.bd .bd-item h3 { margin: 0 0 4px; font-size: 17px; }
.bd .bd-item p { font-size: 12px; margin: 0; }
.bd-ajakan { background: #33182a; color: #e9dce2; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center; }
.bd .bd-ajakan h2 { color: #fff; margin: 8px 0; }
.bd .bd-ajakan p { margin: 0; font-size: 12px; }
.bd .bd-ajakan .bd-label { color: #e3a9bd; }
@media (max-width: 760px) {
  .bd-dua, .bd-tiga, .bd-blog { grid-template-columns: 1fr; gap: 28px; }
  .bd-tiga { gap: 16px; }
}
`;