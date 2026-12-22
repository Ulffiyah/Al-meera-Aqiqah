import {
  FaPaintRoller, FaCouch, FaSeedling, FaHome,
  FaPenNib, FaPeopleCarry, FaGem, FaLayerGroup, FaTags, FaCamera,
} from "react-icons/fa";

const WA = "6282121240025";
const linkWA = (teks) => `https://wa.me/${WA}?text=${encodeURIComponent(teks)}`;

const fitur = [
  [<FaPaintRoller />, "Desain Elegan", "Cantik, hangat, dan penuh makna."],
  [<FaCouch />, "Meja Tamu & Display", "Rapi dan menarik di setiap sudut."],
  [<FaSeedling />, "Rangkaian Bunga", "Bunga segar untuk mempercantik acara."],
  [<FaHome />, "Tata Ruang", "Nyaman dan estetik untuk tamu."],
];

const tema = [
  ["4 Bulanan", "Gender reveal yang manis dan berkesan.", "/Desain/4 bulanan.jpeg"],
  ["7 Bulanan", "Elegan, penuh doa dan harapan terbaik.", "/Desain/7 bulanan.jpeg"],
  ["Aqiqah", "Hangat dan istimewa untuk buah hati.", "/Desain/Aqiqah.jpeg"],
  ["Tasyakuran", "Backdrop eksklusif dan bunga segar.", "/Desain/Tasyakuran.jpeg"],
  ["Tedak Siten", "Adat Jawa untuk bayi 7 bulan lahiran.", "/Desain/Tedak siten 7 bulan.jpeg"],
  ["Paket Lengkap", "Dekorasi, pencahayaan, dan tata ruang.", "/Desain/1.jpeg"],
];

const unggul = [
  [<FaPenNib />, "Desain Eksklusif", "Desain modern, elegan, dan dapat disesuaikan dengan keinginan Anda."],
  [<FaPeopleCarry />, "Tim Profesional", "Dikerjakan oleh tim berpengalaman dengan hasil rapi dan berkualitas."],
  [<FaGem />, "Dekorasi Premium", "Dekorasi elegan dan aesthetic untuk acara lebih berkesan."],
  [<FaLayerGroup />, "Material Berkualitas", "Menggunakan material pilihan yang aman dan berkualitas tinggi."],
  [<FaTags />, "Harga Bersahabat", "Harga kompetitif dengan pelayanan terbaik."],
  [<FaCamera />, "Spot Foto Cantik", "Area foto aesthetic untuk mengabadikan momen spesial."],
];

const langkah = [
  ["1", "Pilih Tema", "Lihat pilihan tema dekorasi yang sesuai dengan acara Anda."],
  ["2", "Konsultasi", "Chat tim kami via WhatsApp untuk atur tanggal dan kebutuhan."],
  ["3", "Kami Dekorasi", "Tim kami datang dan menata semuanya sampai rapi."],
];

function Foto({ src, alt, className = "" }) {
  return (
    <div className={`dc-foto ${className}`}>
      <span>Foto menyusul</span>
      <img src={src} alt={alt} loading="lazy" onError={(e) => (e.target.style.display = "none")} />
    </div>
  );
}

export default function Dekorasi() {
  return (
    <main className="dc">
      {/* HERO */}
      <section className="dc-hero">
        <div className="dc-hero-teks">
          <span className="dc-label">DEKORASI AQIQAH</span>
          <h1>Rayakan Aqiqah dengan Dekorasi yang <em>Hangat</em> &amp; Berkesan</h1>
          <p>Almeera menghadirkan dekorasi indah dan modern untuk setiap momen berharga buah hati Anda.</p>
          <div className="dc-tombol-baris">
            <a className="dc-btn" href={linkWA("Halo Almeera, saya mau tanya dekorasi aqiqah.")} target="_blank" rel="noreferrer">
              Pesan Dekorasi
            </a>
            <a className="dc-btn-garis" href="#tema">Lihat Tema</a>
          </div>
        </div>
        <Foto src="/Desain/dekorasi.jpg" alt="Dekorasi Aqiqah Almeera" className="dc-lengkung" />
      </section>

      {/* 4 KEUNGGULAN SINGKAT */}
      <section className="dc-fitur">
        {fitur.map(([ikon, judul, isi]) => (
          <article key={judul}>
            <span className="dc-ikon">{ikon}</span>
            <h3>{judul}</h3>
            <p>{isi}</p>
          </article>
        ))}
      </section>

      {/* PILIHAN TEMA */}
      <section className="dc-bagian" id="tema">
        <span className="dc-label">PILIHAN TEMA</span>
        <h2>Temukan Dekorasi yang Pas untuk Momenmu</h2>
        <div className="dc-grid">
          {tema.map(([nama, isi, foto]) => (
            <article className="dc-kartu" key={nama}>
              <Foto src={foto} alt={`Dekorasi ${nama}`} />
              <div className="dc-kartu-isi">
                <h3>{nama}</h3>
                <p>{isi}</p>
                <a href={linkWA(`Halo Almeera, saya tertarik dekorasi tema ${nama}.`)} target="_blank" rel="noreferrer">
                  Tanya tema ini →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6 KEUNGGULAN LENGKAP */}
      <section className="dc-bagian">
        <span className="dc-label">KENAPA ALMEERA</span>
        <h2>Dekorasi Cantik, Elegan, dan Bermakna</h2>
        <div className="dc-grid">
          {unggul.map(([ikon, judul, isi]) => (
            <article className="dc-unggul" key={judul}>
              <span className="dc-ikon">{ikon}</span>
              <h3>{judul}</h3>
              <p>{isi}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CARA PESAN */}
      <section className="dc-bagian dc-langkah">
        <span className="dc-label">CARA PESAN</span>
        <h2>Mudah, Tinggal 3 Langkah</h2>
        <div className="dc-langkah-grid">
          {langkah.map(([no, judul, isi]) => (
            <article key={no}>
              <span className="dc-no">{no}</span>
              <h3>{judul}</h3>
              <p>{isi}</p>
            </article>
          ))}
        </div>
      </section>

      {/* AJAKAN */}
      <section className="dc-cta">
        <h2>Percayakan Momen Aqiqah Keluarga Anda pada Almeera</h2>
        <a className="dc-btn terang" href={linkWA("Halo Almeera, saya mau konsultasi dekorasi aqiqah.")} target="_blank" rel="noreferrer">
          Konsultasi Sekarang
        </a>
      </section>
    </main>
  );
}