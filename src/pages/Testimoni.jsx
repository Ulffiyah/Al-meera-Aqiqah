import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";

// Taruh foto di public/testimoni/tamu.webp
const FOTO = "/testimoni/tamu.webp";

const harapan = [
  ["01 / AQIQAH DI RUMAH", "Fokus pada momen bersama", "Saat persiapan hidangan lebih sederhana, keluarga punya lebih banyak waktu untuk menyambut tamu dan menemani si kecil."],
  ["02 / AQIQAH DENGAN DEKORASI", "Ruang kecil, sudut foto yang hangat", "Backdrop sederhana dan palet warna yang serasi bisa membuat sudut rumah terasa istimewa tanpa mengganggu area tamu."],
];

const evaluasi = [
  ["01 / PERSIAPAN", "Kejelasan informasi", "Apakah isi paket, kebutuhan ruang, dan waktu persiapan mudah dipahami sebelum acara?"],
  ["02 / HIDANGAN", "Pengalaman menyajikan", "Apakah kemasan, pembagian porsi, dan cara menyajikan hidangan sesuai dengan rencana?"],
  ["03 / DEKORASI", "Kenyamanan ruang", "Apakah area foto mudah dijangkau tanpa mengganggu jalur tamu atau tempat duduk?"],
];

const panduan = [
  ["Ceritakan konteksnya", "Sebutkan jenis layanan yang digunakan dan gambaran acara, tanpa mencantumkan informasi pribadi anak."],
  ["Sertakan detail yang membantu", "Ceritakan bagian yang berjalan baik dan bagian yang masih bisa diperbaiki."],
  ["Pilih informasi yang boleh dibagikan", "Jika ingin menyertakan foto atau nama keluarga, tanyakan dulu kepada orang yang akan ditampilkan."],
];

function Kartu({ data }) {
  return (
    <div className="ts-grid">
      {data.map(([label, judul, isi]) => (
        <article className="ts-kartu" key={judul}>
          <span className="ts-label">{label}</span>
          <h3>{judul}</h3>
          <p>{isi}</p>
        </article>
      ))}
    </div>
  );
}

export default function Testimoni() {
  const c = useKonten("beranda", BERANDA_AWAL);

  return (
    <main className="ts">
      <style>{css}</style>

      <section className="ts-sec ts-gelap ts-atas">
        <span className="ts-label">03 / TESTIMONI</span>
        <h1>Pengalaman keluarga</h1>
        <blockquote>“Saat hari aqiqah tiba, kami bisa fokus menyambut keluarga dan menikmati waktu bersama si kecil.”</blockquote>
        <small>CONTOH TESTIMONI · ILUSTRASI</small>
      </section>

      <section className="ts-sec">
        <span className="ts-label">ILUSTRASI · BUKAN ULASAN PELANGGAN</span>
        <h2>Seperti apa pengalaman yang ingin kami hadirkan?</h2>
        <Kartu data={harapan} />
      </section>

      <section className="ts-sec ts-dua">
        <div>
          <span className="ts-label">ILUSTRASI SITUASI · BUKAN TESTIMONI</span>
          <h2>Saat tamu datang bergantian</h2>
          <p>Bayangkan aqiqah di rumah dengan keluarga yang datang pada jam berbeda. Hidangan kemasan bisa disiapkan di satu area, sementara ruang utama tetap lega untuk menyambut tamu dan menemani si kecil.</p>
        </div>
        <div className="ts-foto">
          <img src={FOTO} alt="Keluarga menyambut tamu" onError={(e) => (e.target.style.display = "none")} />
        </div>
      </section>

      <section className="ts-sec ts-krem">
        <span className="ts-label">BAHAN EVALUASI</span>
        <h2>Hal yang bisa diceritakan keluarga setelah acara</h2>
        <Kartu data={evaluasi} />
      </section>

      <section className="ts-sec ts-panduan">
        <div>
          <span className="ts-label">PANDUAN UMPAN BALIK</span>
          <h2>Cara membagikan pengalaman Anda</h2>
        </div>
        <div>
          {panduan.map(([judul, isi], i) => (
            <div className="ts-item" key={judul}>
              <span className="ts-label">0{i + 1}</span>
              <div><h3>{judul}</h3><p>{isi}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="ts-sec ts-gelap ts-ajakan">
        <div>
          <span className="ts-label">✦ ALMEERA</span>
          <h2>Punya pengalaman bersama Almeera?</h2>
          <p>Masukan Anda membantu kami memahami apa yang penting bagi keluarga.</p>
        </div>
        <a className="ts-btn" href={"https://wa.me/" + c.noWA} target="_blank" rel="noreferrer">Hubungi Almeera ↗</a>
      </section>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap");
.ts { background: #fffdfa; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.ts *, .ts *::before, .ts *::after { box-sizing: border-box; }
.ts h1, .ts h2, .ts h3, .ts blockquote { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0; }
.ts h2 { font-size: clamp(26px, 3vw, 34px); line-height: 1.25; margin: 10px 0 24px; }
.ts h3 { font-size: 19px; margin: 8px 0; }
.ts p { font-size: 13px; line-height: 1.7; margin: 0; }
.ts-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.ts-krem { background: #f8f2ea; }
.ts-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.ts-gelap { background: #33182a; color: #e9dce2; }
.ts .ts-gelap h1, .ts .ts-gelap h2, .ts .ts-gelap blockquote { color: #fff; }
.ts .ts-gelap .ts-label { color: #e3a9bd; }
.ts-atas { text-align: center; }
.ts .ts-atas h1 { font-size: clamp(30px, 4vw, 44px); margin: 16px 0 24px; }
.ts .ts-atas blockquote { font-style: italic; font-size: clamp(22px, 3vw, 34px); line-height: 1.5; max-width: 640px; margin: 0 auto 16px; }
.ts-atas small { font-size: 10px; letter-spacing: 2px; }
.ts-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
.ts-kartu { background: #f8f2ea; border: 1px solid #efe4da; padding: 18px; }
.ts-krem .ts-kartu { background: #fffdfa; }
.ts-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
.ts-foto { aspect-ratio: 3 / 2; background: #eaded8; border-radius: 8px 80px 8px 8px; overflow: hidden; }
.ts-foto img { width: 100%; height: 100%; object-fit: cover; }
.ts-panduan { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
.ts-item { display: flex; gap: 20px; padding: 14px 0; border-top: 1px solid #e6d9d0; }
.ts .ts-item h3 { margin: 0 0 4px; font-size: 17px; }
.ts-ajakan { display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center; }
.ts .ts-ajakan h2 { margin: 8px 0; }
.ts a.ts-btn { background: #fff; color: #33182a; border-radius: 4px; padding: 11px 18px; font-size: 12px; font-weight: 600; text-decoration: none; }
@media (max-width: 760px) {
  .ts-dua, .ts-panduan { grid-template-columns: 1fr; gap: 24px; }
}
`;