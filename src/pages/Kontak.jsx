import { supabase } from "../lib/supabase";
import { useState } from "react";
import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";

// Taruh foto di public/kontak/catatan.webp
const FOTO = "/kontak/catatan.webp";

const detail = [
  ["01", "Tanggal acara", "Tanggal pasti atau perkiraan waktu pelaksanaan."],
  ["02", "Lokasi", "Kota atau area tempat aqiqah akan diadakan."],
  ["03", "Jumlah tamu", "Perkiraan tamu dan apakah Anda juga perlu dekorasi."],
];

const bahas = [
  ["01 / CERITA ACARA", "Rencana dan kebutuhan", "Ceritakan gambaran acara, siapa yang diundang, dan layanan mana yang ingin diketahui."],
  ["02 / PILIHAN", "Sajian dan dekorasi", "Bandingkan pilihan dengan memperhatikan jumlah tamu, ukuran ruang, dan cara menyajikan makanan."],
  ["03 / KONFIRMASI", "Rincian akhir", "Pastikan tanggal, lokasi, cakupan layanan, dan penawaran sebelum membuat keputusan."],
];

const tanya = [
  ["Boleh bertanya jika tanggal belum pasti?", "Ya, tuliskan perkiraan minggu atau bulan acara agar kebutuhan awal tetap bisa dibahas."],
  ["Bagaimana menjelaskan ruang dekorasi?", "Sebutkan apakah acara di dalam atau di luar ruangan, lalu sertakan ukuran perkiraan atau foto ruang saat berdiskusi."],
  ["Apakah konsultasi berarti sudah memesan?", "Permintaan konsultasi bertujuan membahas kebutuhan. Pemesanan dikonfirmasi setelah rincian layanan disepakati."],
];

function Kartu({ data }) {
  return (
    <div className="kt-tiga">
      {data.map(([label, judul, isi]) => (
        <article className="kt-kartu" key={judul}>
          <span className="kt-label">{label}</span>
          <h3>{judul}</h3>
          <p>{isi}</p>
        </article>
      ))}
    </div>
  );
}

export default function Kontak() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const [data, setData] = useState({ nama: "", nomor: "", rencana: "" });
  const ubah = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const kirim = (e) => {
    e.preventDefault();
    const pesan = `Halo Almeera, saya ${data.nama}.\nNomor WhatsApp: ${data.nomor}\nRencana acara: ${data.rencana}`;
    supabase.from("konsultasi").insert(data).then(({ error }) => error && console.error(error.message));
    window.open(`https://wa.me/${c.noWA}?text=${encodeURIComponent(pesan)}`, "_blank", "noopener");
  };

  return (
    <main className="kt">
      <style>{css}</style>

      <section className="kt-sec kt-gelap kt-dua">
        <div>
          <span className="kt-label">06 / KONTAK</span>
          <h1>{c.ktJudul || "Yuk, rencanakan aqiqah si kecil."}</h1>
          <p>{c.ktIsi || "Ceritakan tanggal dan kebutuhan acara Anda. Tim Almeera akan membantu Anda memilih paket dan dekorasi yang sesuai."}</p>
        </div>
        <form id="formulir" onSubmit={kirim}>
          <div className="kt-baris">
            <label>Nama
              <input name="nama" value={data.nama} onChange={ubah} placeholder="Nama Anda" required />
            </label>
            <label>Nomor WhatsApp
              <input name="nomor" type="tel" value={data.nomor} onChange={ubah} placeholder="08..." required />
            </label>
          </div>
          <label>Rencana acara
            <textarea name="rencana" rows="3" value={data.rencana} onChange={ubah} placeholder="Contoh: tanggal, lokasi, dan jumlah tamu" required />
          </label>
          <button type="submit">Kirim permintaan ↗</button>
        </form>
      </section>

      <section className="kt-sec kt-krem">
        <span className="kt-label">SEBELUM MENGHUBUNGI KAMI</span>
        <h2>Tiga detail untuk memulai konsultasi</h2>
        <Kartu data={detail} />
      </section>

      <section className="kt-sec kt-dua">
        <div className="kt-foto">
          <img key={c.ktFoto || FOTO} src={c.ktFoto || FOTO} alt="Mencatat rencana acara" onError={(e) => (e.target.style.display = "none")} />
        </div>
        <div>
          <span className="kt-label">CONTOH PESAN · ILUSTRASI</span>
          <h2>Belum tahu mulai dari mana?</h2>
          <p>“Halo Almeera, kami sedang merencanakan aqiqah di pertengahan bulan. Perkiraan 30 tamu. Kami ingin tahu pilihan nasi kotak dan dekorasi sederhana untuk ruang tamu.”</p>
        </div>
      </section>

      <section className="kt-sec">
        <span className="kt-label">ALUR KONSULTASI</span>
        <h2>Hal yang akan kita bahas</h2>
        <Kartu data={bahas} />
      </section>

      <section className="kt-sec kt-krem kt-faq">
        <div>
          <span className="kt-label">TANYA JAWAB KONTAK</span>
          <h2>Sebelum mengirim permintaan</h2>
        </div>
        <div>
          {tanya.map(([judul, isi], i) => (
            <div className="kt-item" key={judul}>
              <span className="kt-label">0{i + 1}</span>
              <div><h3>{judul}</h3><p>{isi}</p></div>
            </div>
          ))}
        </div>
      </section>

      {(c.kontakTambahan || []).map((b) => (
        <section className="kt-sec" key={b.id}>
          <h2>{b.judul}</h2>
          <p style={{ whiteSpace: "pre-line" }}>{b.isi}</p>
          {b.foto && <img src={b.foto} alt={b.judul} style={{ maxWidth: "100%", marginTop: 16 }} />}
        </section>
      ))}

      <section className="kt-sec kt-gelap kt-ajakan">
        <div>
          <span className="kt-label">✦ ALMEERA</span>
          <h2>Siapkan catatan rencana Anda</h2>
          <p>Tanggal perkiraan, lokasi, dan jumlah tamu sudah cukup sebagai awal.</p>
        </div>
        <a className="kt-btn" href="#formulir">Ke formulir konsultasi ↗</a>
      </section>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@400;500&display=swap");
.kt { background: #fffdfa; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.kt *, .kt *::before, .kt *::after { box-sizing: border-box; }
.kt h1, .kt h2, .kt h3 { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0; }
.kt h1 { font-size: clamp(32px, 4.5vw, 48px); line-height: 1.25; margin: 14px 0; }
.kt h2 { font-size: clamp(26px, 3vw, 34px); line-height: 1.25; margin: 10px 0 22px; }
.kt h3 { font-size: 18px; margin: 8px 0; }
.kt p { font-size: 13px; line-height: 1.7; margin: 0; }
.kt-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.kt-krem { background: #f8f2ea; }
.kt-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.kt-gelap { background: #33182a; color: #e9dce2; }
.kt .kt-gelap h1, .kt .kt-gelap h2 { color: #fff; }
.kt .kt-gelap .kt-label { color: #e3a9bd; }
.kt-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.kt form { background: #fffdfa; color: #33182a; border-radius: 8px; padding: 20px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.kt label { display: flex; flex-direction: column; gap: 6px; font-size: 11px; font-weight: 600; width: 100%; }
.kt-baris { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; }
.kt input, .kt textarea { width: 100%; min-width: 0; font: inherit; font-weight: 400; font-size: 13px; color: #33182a; background: #f8f2ea; border: 1px solid #e6d9d0; border-radius: 4px; padding: 10px; resize: vertical; }
.kt button { background: #8e3a59; color: #fff; border: 0; border-radius: 4px; padding: 11px 18px; font-size: 12px; font-weight: 600; cursor: pointer; }
.kt-tiga { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.kt-kartu { background: #f8f2ea; border: 1px solid #efe4da; padding: 18px; }
.kt-krem .kt-kartu { background: #fffdfa; }
.kt-foto { aspect-ratio: 3 / 2; background: #eaded8; border-radius: 80px 8px 8px 8px; overflow: hidden; }
.kt-foto img { width: 100%; height: 100%; object-fit: cover; }
.kt-faq { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
.kt-item { display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; }
.kt .kt-item h3 { margin: 0 0 4px; }
.kt-ajakan { display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center; }
.kt .kt-ajakan h2 { margin: 8px 0; }
.kt a.kt-btn { background: #fff; color: #33182a; border-radius: 4px; padding: 11px 18px; font-size: 12px; font-weight: 600; text-decoration: none; }
@media (max-width: 760px) {
  .kt-dua, .kt-tiga, .kt-faq, .kt-baris { grid-template-columns: 1fr; gap: 24px; }
}
`;