import { useState } from "react";

const accordion = [
  ["Tipe Bervariasi", "Kami menyediakan paket aqiqah hemat dengan pilihan tipe kambing/domba jenis jantan/betina berbagai varian dan ukuran."],
  ["Bisa Pesan Kambing + Masak Saja", "Anda dapat memesan kambing + masak saja, artinya tidak harus pakai nasi box."],
  ["Nasi Box", "Kami menyediakan menu nasi box berbagai pilihan dan varian isi, mulai dari tipe Standar, Medium, Premium, dan Exclusive box."],
  ["Berpengalaman", "Sejak 2016 kami selalu menjamin kepuasan Anda dengan pelayanan dan olahan catering masakan kami."],
];

const NOMOR_WA = "6282121240025";

export default function Kontak() {
  const [buka, setBuka] = useState(0);
  const [nama, setNama] = useState("");
  const [hp, setHp] = useState("");
  const [pesan, setPesan] = useState("");

  const kirim = (e) => {
    e.preventDefault();
    const teks = `Halo Almeera, saya ${nama} (${hp}).\n${pesan}`;
    window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`, "_blank");
  };

  return (
    <main className="kt">
      <section className="kt-atas">
        <h1>Hubungi Kami</h1>
        <p>
          Beragam pilihan paket aqiqah dari Aqiqah Almeera, menu yang SEDAP mulai dari menu Nusantara,
          Asian, &amp; Western. Setiap masakan terjamin halal, karena Aqiqah Almeera sudah bersertifikat
          JULEHA (Juru Sembelih Halal).
        </p>
      </section>

     <section className="kt-dua">
  <div className="kt-foto">
    <span>Foto menyusul</span>
    <img
      src="/kontak.jpg"
      alt="Konsultasi Aqiqah Almeera"
      onError={(e) => (e.target.style.display = "none")}
    />
  </div>

  <div>
    <h2>JASA LAYANAN AQIQAH SIAP SAJI PROFESIONAL</h2>
    <p>
      Menjalankan setiap amanah aqiqah dari Anda sesuai dengan Syariat Islam dan berkomitmen
      menghasilkan menu pilihan terbaik di setiap masakannya.
    </p>
    <div className="kt-acc">
      {accordion.map(([judul, isi], i) => (
        <div className="kt-acc-item" key={judul}>
          <button
            type="button"
            className={buka === i ? "aktif" : ""}
            onClick={() => setBuka(buka === i ? -1 : i)}
          >
            <span>{judul}</span>
            <span>{buka === i ? "−" : "+"}</span>
          </button>
          {buka === i && <p>{isi}</p>}
        </div>
      ))}
    </div>
  </div>
</section>

      <section className="kt-dua kt-bawah">
        <div>
          <h2 className="kt-miring">Kirim Pesan</h2>
          <form className="kt-form" onSubmit={kirim}>
            <input placeholder="Nama Anda" value={nama} onChange={(e) => setNama(e.target.value)} required />
            <input placeholder="No. WhatsApp" value={hp} onChange={(e) => setHp(e.target.value)} required />
            <textarea rows="5" placeholder="Tulis pesan Anda" value={pesan} onChange={(e) => setPesan(e.target.value)} required />
            <button type="submit">Kirim via WhatsApp</button>
          </form>
        </div>
        <div>
          <h2>KANTOR PUSAT DAN PELAYANAN</h2>
          <p>Ayah, Bunda bisa kunjungi kami di kantor pusat dan pelayanan Aqiqah Almeera.</p>
          <ul className="kt-info">
            <li>📍 Jl. Flores No.28B, RT.2/RW.15, Rawapasung, Sidanegara, Kec. Cilacap Tengah, Kabupaten Cilacap, Jawa Tengah 53223.</li>
            <li>📞 0821-2124-0025</li>
            <li>🕖 Senin - Sabtu, 07.00 - 21.00 WIB</li>
            <li>🚫 Minggu tutup</li>
          </ul>
        </div>
      </section>
    </main>
  );
}