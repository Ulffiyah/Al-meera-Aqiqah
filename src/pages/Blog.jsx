import DaftarArtikel from "../components/DaftarArtikel";

// ===== ISI TEKSMU DI SINI =====
const kutipanBanner = `Tradisi aqiqah ini berakar dari sejarah kurban Nabi Ibrahim AS. dan syariat aqiqah sendiri sebenarnya sudah dikenal dan biasa dilakukan orang sejak jaman jahiliyah, namun dengan cara yang berbeda sebagaimana sabda Rasulullah SAW. :

“Dahulu kami di masa jahiliyah, apabila seseorang di antara kami mempunyai anak, ia menyembelih kambing dan melumuri kepalanya dengan darah kambing itu. Maka, setelah Allah mendatangkan Islam, kami menyembelih kambing, mencukur (menggundul) kepala si bayi, dan melumurinya dengan minyak wangi.”`;

const judulSosmed = "Kunjungi akun sosial media kami";
const isiSosmed = "Dapatkan info terbaru dan terupdate seputar promo, kuis, give away, atau info menarik lainnya.";

// foto: nama file di public/sosmed (tangkapan layar akunnya, boleh dikosongkan dulu)
// link: alamat akun resmi
const sosmed = [
  { nama: "FB", tombol: "Visit Our FB", foto: "fb.jpg", link: "https://facebook.com/" },
  { nama: "IG", tombol: "Visit IG", foto: "ig.jpg", link: "https://instagram.com/" },
  { nama: "TikTok", tombol: "Visit Our TikTok", foto: "tiktok.jpg", link: "https://tiktok.com/" },
];
// ==============================

export default function Blog() {
  const [pembuka, ...sisa] = kutipanBanner.split("\n\n");
const hadis = sisa.join("\n\n");

  return (
    <main>
     <section className="blog-banner">
  <div className="pedia">
    <h2>
      #AQIQAH<span>PEDIA</span>
    </h2>
    <p className="pedia-sub">
      TERNYATA AQIQAH ITU DILAKUKAN SAMA
      <span>ORANG-ORANG JAMAN JAHILIYAH JUGA LHO</span>
    </p>
  </div>

  <div className="kutipan-kartu">
    <p className="pembuka">{pembuka}</p>
    <div className="pemisah"><span>✦</span></div>
    <blockquote>{hadis}</blockquote>
  </div>
</section>

<section className="ar-bagian">
  <div className="ar-kepala">
    <span className="ar-label">BLOG ALMEERA</span>
    <h2>Artikel &amp; <em>Tips</em> Aqiqah</h2>
    <span className="ar-garis"></span>
    <p>Informasi seputar aqiqah, catering, dan persiapan menyambut buah hati.</p>
  </div>
  <DaftarArtikel />
</section>

      <section className="news">
        <div className="news-garis" />
        <h2>NEWS UPDATE</h2>
      </section>

      <section className="sosmed">
        <div className="sosmed-teks">
          <h3>{judulSosmed}</h3>
          <p>{isiSosmed}</p>
        </div>

        <div className="sosmed-grid">
          {sosmed.map((s) => (
            <div className="sosmed-item" key={s.nama}>
              <div className="hp">
                <img
                  src={`/sosmed/${s.foto}`}
                  alt={s.nama}
                  onError={(e) => (e.target.style.display = "none")}
                />
                <span className="hp-nama">{s.nama}</span>
              </div>
              <a className="btn-visit" href={s.link} target="_blank" rel="noreferrer">
                {s.tombol}
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}