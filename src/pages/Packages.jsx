import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";

// Taruh foto di public/paket/nasi-box.webp
const FOTO = "/paket/nasi-box.webp";

const paket = [
  ["01 / PRAKTIS", "Esensial", "Sajian untuk syukuran di rumah bersama keluarga.", ["Menu olahan kambing", "Nasi, lauk pendamping, dan sambal", "Kemasan nasi kotak"]],
  ["02 / UNTUK JAMUAN", "Keluarga", "Pilihan menu yang lebih beragam untuk menjamu tamu.", ["Pilihan olahan kambing", "Menu pendamping tambahan", "Nasi kotak untuk tamu dan keluarga"]],
  ["03 / DENGAN DEKORASI", "Istimewa", "Hidangan dan dekorasi dalam satu paket.", ["Pilihan sajian aqiqah", "Backdrop dan dekorasi tematik", "Penataan area foto"]],
];

const tanya = [
  ["Paket mana yang mencakup dekorasi?", "Paket Istimewa mencakup backdrop, dekorasi tematik, dan penataan area foto."],
  ["Apa yang perlu disiapkan saat bertanya soal paket?", "Sampaikan tanggal acara, lokasi, dan perkiraan jumlah tamu agar pilihan paket bisa disesuaikan."],
];

const tabel = [
  ["Cocok untuk", "Syukuran di rumah", "Jamuan untuk tamu", "Acara dengan dekorasi"],
  ["Hidangan", "Olahan kambing dan pelengkap", "Pilihan olahan dan pendamping", "Pilihan sajian aqiqah"],
  ["Penyajian", "Kemasan nasi kotak", "Nasi kotak untuk tamu", "Konfirmasi saat konsultasi"],
  ["Dekorasi", "Tidak tercantum", "Tidak tercantum", "Backdrop dan area foto"],
];

const catatan = [
  ["Hitung porsi secara terpisah", "Bedakan tamu yang makan di tempat dan penerima nasi kotak agar perhitungan lebih jelas."],
  ["Sampaikan kebutuhan menu", "Ceritakan preferensi rasa atau kebutuhan makanan tertentu sebelum menyepakati pilihan sajian."],
  ["Tanyakan cakupan penawaran", "Pastikan isi paket, jumlah porsi, waktu penyerahan, dan tambahan dekorasi sesuai kesepakatan."],
];

export default function Packages() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const wa = "https://wa.me/" + c.noWA;
  const Tombol = ({ teks = "Tanya paket" }) => (
    <a className="pk-btn" href={wa} target="_blank" rel="noreferrer">{teks} ↗</a>
  );

  return (
    <main className="pk">
      <style>{css}</style>

      <section className="pk-sec krem tengah">
        <span className="pk-label">02 / PACKAGES</span>
        <h1>Pilih paket aqiqah</h1>
        <p>Sesuaikan hidangan dan dekorasi dengan kebutuhan keluarga Anda.</p>
        <div className="pk-tiga">
          {paket.map(([label, nama, isi, poin]) => (
            <article className={"pk-kartu" + (nama === "Keluarga" ? " gelap" : "")} key={nama}>
              <span className="pk-label">{label}</span>
              <h2>{nama}</h2>
              <p>{isi}</p>
              <ul>{poin.map((x) => <li key={x}>✓ {x}</li>)}</ul>
              <Tombol />
            </article>
          ))}
        </div>
      </section>

      <section className="pk-sec">
        <span className="pk-label">SEBELUM MEMILIH</span>
        <h2>Pertanyaan seputar paket</h2>
        {tanya.map(([q, a]) => (
          <div className="pk-tanya" key={q}><strong>{q}</strong><p>{a}</p></div>
        ))}
      </section>

      <section className="pk-sec krem pk-dua">
        <div className="pk-foto">
          <img src={FOTO} alt="Nasi box aqiqah" onError={(e) => (e.target.style.display = "none")} />
        </div>
        <div>
          <span className="pk-label">REFERENSI SAJIAN</span>
          <h2>Kenali pilihan hidangannya</h2>
          <p>Sajian bisa dibahas mulai dari olahan kambing, nasi, dan lauk pendamping. Pertimbangkan apakah hidangan akan dinikmati di lokasi atau dibagikan dalam kemasan. Foto ini ilustrasi; konfirmasikan pilihan menu saat konsultasi.</p>
        </div>
      </section>

      <section className="pk-sec">
        <span className="pk-label">BANDINGKAN SEKILAS</span>
        <h2>Cakupan tiap paket</h2>
        <div className="pk-geser">
          <table>
            <thead>
              <tr><th>Cakupan</th>{paket.map(([, n]) => <th key={n}>{n}</th>)}</tr>
            </thead>
            <tbody>
              {tabel.map((baris) => (
                <tr key={baris[0]}>{baris.map((sel, i) => <td key={i}>{sel}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pk-sec krem pk-catatan">
        <div>
          <span className="pk-label">AGAR PILIHAN LEBIH TEPAT</span>
          <h2>Catatan sebelum menentukan paket</h2>
        </div>
        <div>
          {catatan.map(([judul, isi], i) => (
            <div className="pk-item" key={judul}>
              <span className="pk-label">0{i + 1}</span>
              <div><h3>{judul}</h3><p>{isi}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="pk-sec pk-ajakan">
        <div>
          <span className="pk-label">✦ ALMEERA</span>
          <h2>Butuh bantuan membandingkan paket?</h2>
          <p>Sampaikan tanggal, lokasi, dan perkiraan jumlah porsi.</p>
        </div>
        <Tombol />
      </section>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@400;500&display=swap");
.pk { background: #fffdfa; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.pk *, .pk *::before, .pk *::after { box-sizing: border-box; }
.pk h1, .pk h2, .pk h3 { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0; }
.pk h1 { font-size: clamp(32px, 4vw, 46px); margin: 12px 0; }
.pk h2 { font-size: clamp(26px, 3vw, 34px); line-height: 1.25; margin: 10px 0 20px; }
.pk p { font-size: 13px; line-height: 1.7; margin: 0; }
.pk-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.pk-sec.krem { background: #f8f2ea; }
.pk-sec.tengah { text-align: center; }
.pk-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.pk-tiga { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 28px; text-align: left; }
.pk-kartu { background: #fffdfa; border: 1px solid #efe4da; border-radius: 6px; padding: 20px; display: flex; flex-direction: column; align-items: flex-start; }
.pk .pk-kartu h2 { margin: 8px 0; }
.pk-kartu ul { list-style: none; padding: 14px 0 0; margin: 14px 0; border-top: 1px solid #e6d9d0; width: 100%; font-size: 12px; line-height: 2; flex: 1; }
.pk .pk-kartu.gelap { background: #33182a; color: #e9dce2; }
.pk .pk-kartu.gelap h2 { color: #fff; }
.pk .pk-kartu.gelap .pk-label { color: #e3a9bd; }
.pk a.pk-btn { display: inline-block; background: #fff; color: #33182a; border: 1px solid #e6d9d0; border-radius: 4px; padding: 10px 16px; font-size: 12px; font-weight: 600; text-decoration: none; }
.pk-tanya { display: grid; grid-template-columns: 1fr 1.3fr; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; font-size: 14px; color: #33182a; }
.pk-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.pk-foto { aspect-ratio: 3 / 2; background: #eaded8; border-radius: 80px 8px 8px 8px; overflow: hidden; }
.pk-foto img { width: 100%; height: 100%; object-fit: cover; }
.pk-geser { overflow-x: auto; }
.pk table { width: 100%; min-width: 620px; border-collapse: collapse; font-size: 12px; }
.pk th, .pk td { padding: 14px 10px; text-align: left; border-bottom: 1px solid #e6d9d0; }
.pk th { background: #33182a; color: #fff; }
.pk td:first-child { font-weight: 600; color: #33182a; }
.pk-catatan { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
.pk-item { display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; }
.pk-item h3 { font-size: 17px; margin-bottom: 4px; }
.pk-ajakan { background: #33182a; color: #e9dce2; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center; }
.pk .pk-ajakan h2 { color: #fff; margin: 8px 0; }
.pk .pk-ajakan .pk-label { color: #e3a9bd; }
@media (max-width: 760px) {
  .pk-tiga, .pk-dua, .pk-catatan, .pk-tanya { grid-template-columns: 1fr; gap: 16px; }
}
`;