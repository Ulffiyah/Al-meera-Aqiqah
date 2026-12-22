import { useRef, useState } from "react";
import { useKonten } from "../lib/useKonten";
import { useLayanan } from "../lib/useLayanan";
import { useTestimoni } from "../lib/useTestimoni";
import { BERANDA_AWAL } from "../lib/kontenAwal";
import { Link } from "react-router-dom";

// ===== ISI TEKSMU DI SINI =====




// ==============================



// ===== ISI TEKSMU DI SINI (bagian tambahan) =====

const testiBeranda = [
  { kutipan: "“Pelayanan Memuaskan Respon Cepat. Terus Semangat”.", nama: "BAMBANG SETIAWAN", jabatan: "Founder Syirkahpreneur", foto: "pak Bambang.webp" },
  { kutipan: "Saya Yess aja :)", nama: "ROMI ANGGER HIDAYAT", jabatan: "Jagoan Branding, Local Brand Activist", foto: "Pak Romi.webp" },
  { kutipan: "Daging empuk, ketika dimasak bumbunya meresap sempurna.", nama: "KUNCORO", jabatan: "G-Coach, Trainer Bussiness", foto: "pak Kuncoro.webp" },
];




const logoAsosiasi = [
  ["ASPAQIN", "logo-aspaqin-aqiqahcilacap.com_.webp"],
  ["HPDKI", "logo-hpdki-png.webp"],
  ["JULEHA", "logo-juleha-aqiqah-almeera.webp"],
];
// ================================================

// Foto kalau ada, kalau tidak ada tampil kotak berisi emoji
function Foto({ src, alt, emoji, kelas = "" }) {
  const [gagal, setGagal] = useState(false);
  return (
    <div className={`foto-kotak ${kelas}`}>
      {gagal ? <span>{emoji}</span> : <img src={src} alt={alt} onError={() => setGagal(true)} />}
    </div>
  );
}

export default function Beranda() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const emojiPaket = ["🍢", "📦", "🍱"];
  const pilihanKartu = c.pilihan.map(([nama, isi, foto], i) => ({ nama, isi, foto, emoji: emojiPaket[i] || "📦" }));
  const daftarLayanan = useLayanan();
  const daftarTesti = useTestimoni();
  const slider = useRef(null);
  const geser = (arah) =>
    slider.current.scrollBy({ left: arah * 320, behavior: "smooth" });

  return (
    <main>
      <section className="hero home">
        <p>{c.heroAtas}</p>
        <h1>{c.heroJudul}</h1>
        <p>{c.heroIsi}</p>
      </section>

      <div className="blok-aqiqah">
        <section className="aq">
          <span className="aq-label">MENGENAL AQIQAH</span>
          <h2>Apa Itu <span>Aqiqah?</span></h2>
          <span className="aq-garis"></span>
          <p className="aq-isi">{c.penjelasan}</p>

          <div className="aq-grid">
            <article className="aq-kartu laki">
              <div className="aq-ikon">👦</div>
              <h3>Anak Laki-laki</h3>
              <span className="aq-jumlah">{c.jumlahLaki}</span>
              <ul>
                {c.lakiLaki.map((poin) => (
                  <li key={poin}><i>✓</i>{poin}</li>
                ))}
              </ul>
            </article>

            <article className="aq-kartu perempuan">
              <div className="aq-ikon">👧</div>
              <h3>Anak Perempuan</h3>
              <span className="aq-jumlah">{c.jumlahPerempuan}</span>
              <ul>
                {c.perempuan.map((poin) => (
                  <li key={poin}><i>✓</i>{poin}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="terbaik">
          <div className="terbaik-teks">
            <h2>
              {c.terbaikJudul} <span>{c.terbaikOranye}</span>
            </h2>
            <p className="kutipan">
              “{c.kutipan}” <strong>{c.sumberKutipan}</strong>
            </p>
            <div className="tombol-baris">
              <a className="btn-oranye" href={"https://wa.me/" + c.noWA} target="_blank" rel="noreferrer">
                💬 Pesan Sekarang
              </a>
              <Link className="btn-oranye" to="/packages">Lihat Paket 📦</Link>
            </div>
          </div>
          <div className="terbaik-foto">
            <span>Foto menyusul</span>
            <img
              src={c.terbaikFoto}
              alt="Layanan Aqiqah dan Catering"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
        </section>
      </div>

      <section className="kenalan">
        <p className="kenalan-atas">Memperkenalkan.....</p>
        <h2>
          Jasa Aqiqah &amp; Catering <span>Almeera</span>
        </h2>
        <div className="kenalan-isi">
          <ul>
            {c.poinJasa.map(([judul, isi]) => (
              <li key={judul}>
                <span className="centang">✓</span>
                <div>
                  <strong>{judul}</strong>
                  <p>{isi}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="kartu-kenapa">
            <img src="/logo-putih.png" alt="Almeera" className="kenapa-logo" />
            <h3>Kenapa Aqiqah Almeera jadi Pilihan?</h3>
            <ul>
              {c.alasan.map((a) => (
                <li key={a}>
                  <span>✓</span> {a}
                </li>
              ))}
            </ul>
            <small>*Syarat dan Ketentuan Berlaku</small>
          </div>
        </div>
      </section>

      <section className="layanan">
        <div className="layanan-grid">
          <div className="layanan-judul">
            <h2>Layanan Kami</h2>
            <p>Solusi lengkap untuk momen berharga buah hati Anda.</p>
            <span className="garis-oranye"></span>
          </div>
          {daftarLayanan.map(([ikon, judul, isi]) => (
            <article className="layanan-kartu" key={judul}>
              <div className="layanan-atas">
                <span className="layanan-ikon">{ikon}</span>
                <h3>{judul}</h3>
              </div>
              <hr />
              <p>{isi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tentang">
        <h2>Testimoni Pelanggan</h2>
      </section>
      <section className="slider-wrap">
        <button className="panah" onClick={() => geser(-1)} aria-label="Sebelumnya">‹</button>
        <div className="slider" ref={slider}>
          {daftarTesti.map((t) => (
            <img key={t.id} src={t.src} alt={t.alt} loading="lazy" />
          ))}
        </div>
        <button className="panah" onClick={() => geser(1)} aria-label="Berikutnya">›</button>
      </section>

      {/* 1. Pilihan paket */}
      <section className="bn-bagian">
        <h2 className="bn-judul">{c.pilihanJudul}</h2>
        {c.pilihanIsi.map((p) => (
          <p className="bn-isi" key={p}>{p}</p>
        ))}
        <div className="bn-grid">
          {pilihanKartu.map((p) => (
            <article className="bn-kartu" key={p.nama}>
              <Foto src={`/pilihan/${p.foto}`} alt={p.nama} emoji={p.emoji} kelas="persegi" />
              <h3>{p.nama}</h3>
              <p>{p.isi}</p>
            </article>
          ))}
        </div>
        <Link className="bn-tombol" to="/packages">Lihat Semua Paket</Link>
      </section>

      {/* 2. Testimonial */}
      <section className="bn-bagian">
        <h2 className="bn-judul gelap">{c.testiJudul}</h2>
        <p className="bn-isi">{c.testiIsi}</p>
        <div className="bn-grid">
          {testiBeranda.map((t) => (
            <article className="bn-testi" key={t.nama + t.kutipan}>
              <p className="bn-kutip">“{t.kutipan}”</p>
              <Foto src={`/orang/${t.foto}`} alt={t.nama} emoji="🙂" kelas="bulat" />
              <div className="bintang">★★★★★</div>
              <h3>{t.nama}</h3>
              <small>{t.jabatan}</small>
            </article>
          ))}
        </div>
        <Link className="bn-tombol coklat" to="/testimoni">Testimonial Lain ›</Link>
      </section>

      {/* 3. Delivery */}
      <section className="bn-bagian">
        <h2 className="bn-judul">{c.promoJudul}</h2>
        <div className="bn-delivery">
          {c.promoFoto.map((f) => (
            <Foto key={f} src={`/delivery/${f}`} alt={f.replace(/\.[^.]+$/, "")} emoji="🚚" kelas="persegi" />
          ))}
        </div>
      </section>

      {/* 4. Kunjungi kami */}
      <section className="bn-bagian">
        <h2 className="bn-judul">KUNJUNGI KAMI</h2>
        <div className="bn-lokasi">
          <div className="bn-area">
            <h2>SERVICE AREA</h2>
            <strong>CILACAP</strong>
            <p>{c.areaIsi}</p>
            <p>{c.areaDaftar.join(", ")}.</p>
          </div>
          <iframe
            title="Lokasi Aqiqah Almeera"
            src="https://www.google.com/maps?q=-7.6998756,109.0210682&z=16&output=embed"
            loading="lazy"
          />
        </div>
      </section>

      {/* 5. Asosiasi */}
      <section className="bn-bagian">
        <h3 className="bn-sub">KAMI TERDAFTAR DI ASOSIASI</h3>
        <div className="bn-logo">
          {logoAsosiasi.map(([nama, file]) => (
            <img key={nama} src={`/asosiasi/${file}`} alt={`Logo ${nama}`} onError={(e) => (e.target.style.display = "none")} />
          ))}
        </div>
      </section>

      {/* 6. Berita terbaru */}
      <section className="bn-bagian">
        <h2 className="bn-judul gelap serif">BERITA TERBARU</h2>
        <p className="bn-isi">{c.beritaIsi}</p>
        <Link className="bn-tombol coklat" to="/blog">Baca di Blog ›</Link>
      </section>

      <section className="hero">
        <h2>Siap Aqiqah Bersama Kami?</h2>
        <a className="btn" href={"https://wa.me/" + c.noWA} target="_blank" rel="noreferrer">
          Pesan Sekarang
        </a>
      </section>
    </main>
  );
}