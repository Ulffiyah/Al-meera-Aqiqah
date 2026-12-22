import { useState, useEffect, useRef } from "react";
import { useTestimoniData } from "../lib/useTestimoniData";
import { useGaleri } from "../lib/useGaleri";
import { useBanner } from "../lib/useBanner";

// ===== ISI TESTIMONI DI SINI =====
const testimoni = [
  { kutipan: "Urusan aqiqah gak usah pusing… Tinggal order aja ke Aqiqah Almeera, bereessss…. Pelayanan super OKE dan rasanya uenaaak banget.", nama: "Metri Gomet Pujiarto", jabatan: "Reseller Mutant dan Alumni Billionaire Store", foto: "orang1.jpg" },
  { kutipan: "Pelayanan Memuaskan, Respon Cepat, Terus Semangat", nama: "Bambang Setyawan", jabatan: "Founder Syirkahpreneur", foto: "orang2.jpg" },
  { kutipan: "Aqiqah Cilacap Daging empuk, ketika dimasak bumbunya meresap sempurna.", nama: "Kuncoro", jabatan: "G-Coach, Trainner Bussiness", foto: "orang3.jpg" },  
];
// =================================

const fotoTestimoni = [1, 2, 3, 4, 5];
const fotoLatar = ["/hero.jpg", "/testimoni/1.jpg", "/testimoni/2.jpg"];

export default function Testimoni() {
  const [aktif, setAktif] = useState(0);
  const [awal, setAwal] = useState(null);
  const db = useTestimoniData();
  const adaIsi = db.filter((r) => r.isi);
  const daftarKartu = adaIsi.length
    ? adaIsi.map((r) => ({ kutipan: r.isi, nama: r.nama, jabatan: r.jabatan || "", foto: r.foto_url || "/orang/kosong.jpg" }))
    : testimoni.map((x) => ({ ...x, foto: `/orang/${x.foto}` }));
  const galeriDb = useGaleri().filter((r) => r.foto_url);
  const galeriSrc = galeriDb.length ? galeriDb.map((r) => r.foto_url) : fotoTestimoni.map((n) => "/testimoni/" + n + ".jpg");
  const bannerDb = useBanner().filter((r) => r.foto_url);
  const latar = bannerDb.length ? bannerDb.map((r) => r.foto_url) : fotoLatar;
  const total = latar.length;
  const ke = (i) => setAktif((i + total) % total);

  useEffect(() => {
    const t = setInterval(() => setAktif((a) => (a + 1) % total), 4000);
    return () => clearInterval(t);
  }, [total]);

  const deret = useRef(null);
  const geserTesti = (arah) =>
    deret.current.scrollBy({ left: arah * 280, behavior: "smooth" });

  return (
    <main>
            <section className="ts-wrap">
        <div className="ts-judul">
          <h1>Dipercaya Banyak Keluarga</h1>
          <p>Simak pengalaman nyata pelanggan yang telah merasakan layanan aqiqah dan catering Aqiqah Almeera.</p>
        </div>

        <div
          className="ts-slider"
          onTouchStart={(e) => setAwal(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (awal === null) return;
            const selisih = e.changedTouches[0].clientX - awal;
            if (Math.abs(selisih) > 40) ke(aktif + (selisih < 0 ? 1 : -1));
            setAwal(null);
          }}
        >
          <div className="ts-track" style={{ transform: `translateX(-${aktif * 100}%)` }}>
            {latar.map((src) => (
              <div key={src} className="ts-slide">
                <img src={src} alt="Testimoni pelanggan Aqiqah Almeera" />
              </div>
            ))}
          </div>

          <button className="ts-panah kiri" onClick={() => ke(aktif - 1)} aria-label="Sebelumnya">‹</button>
          <button className="ts-panah kanan" onClick={() => ke(aktif + 1)} aria-label="Berikutnya">›</button>
        </div>

        <div className="ts-titik">
          {latar.map((_, i) => (
            <button key={i} className={i === aktif ? "on" : ""} onClick={() => ke(i)} aria-label={`Foto ${i + 1}`} />
          ))}
        </div>
      </section>
      
      <section className="apa-kata">
        <h2>Apa Kata Mereka Tentang Kami</h2>
        <p className="pengantar">Ratusan konsumen sudah merasakan aqiqah bersama kami, berikut ini testimoni mereka.</p>

        <div className="testi-wrap">
          <button className="panah" onClick={() => geserTesti(-1)} aria-label="Sebelumnya">‹</button>

          <div className="testi-grid" ref={deret}>
            {daftarKartu.map((t) => (
              <article className="testi-card" key={t.nama + t.kutipan}>
                <span className="kutip">❝</span>
                <p className="isi">“{t.kutipan}”</p>
                <img
                  src={t.foto}
                  alt={t.nama}
                  onError={(e) => (e.target.style.display = "none")}
                />
                <h3>{t.nama}</h3>
                <small>{t.jabatan}</small>
              </article>
            ))}
          </div>

          <button className="panah" onClick={() => geserTesti(1)} aria-label="Berikutnya">›</button>
        </div>
      </section>

      <section className="testi-lain">
  <h2>Testimoni Lainnya</h2>
  <p>Berbagai testimoni dari berbagai kalangan yang sudah menjadi pelanggan kami dan sudah merasakan produk aqiqah dan catering kami..</p>
</section>

      <section className="galeri">
  {galeriSrc.map((s, n) => (
    <img key={n} src={s} alt={`Testimoni pelanggan ${n + 1}`} loading="lazy" />
  ))}
</section>
    </main>
  );
}