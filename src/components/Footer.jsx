import { useKonten } from "../lib/useKonten";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaWhatsapp } from "react-icons/fa";

// ===== ISI DATA FOOTER DI SINI =====
const alamatAwal = "Jl. Flores No.28B, RT.2/RW.15, Rawapasung, Sidanegara, Kec. Cilacap Tengah, Kabupaten Cilacap, Jawa Tengah 53223";
const noWAAwal = "6282121240025";          // format 62..., tanpa + dan spasi
const tampilWAAwal = "+62 821-2124-0025";  // tulisan yang tampil
const teleponAwal = "0282 5566911";
const emailAwal = "aqiqahalmeera@gmail.com";

// Isi link akun Anda. Yang dikosongkan ("") tidak akan tampil.
const sosial = [
  { nama: "Facebook", ikon: <FaFacebookF />, link: "" },
  { nama: "Instagram", ikon: <FaInstagram />, link: "" },
  { nama: "YouTube", ikon: <FaYoutube />, link: "" },
  { nama: "TikTok", ikon: <FaTiktok />, link: "" },
];
// ====================================

export default function Footer() {
  const c = useKonten("beranda", {});
  const alamat = c.ftAlamatIsi || alamatAwal;
  const noWA = c.noWA || noWAAwal;
  const tampilWA = c.ftTampilWA || (noWA === noWAAwal ? tampilWAAwal : "+" + noWA);
  const telepon = c.ftTelepon || teleponAwal;
  const email = c.ftEmail || emailAwal;
  return (
    <footer className="footer">
      <style>{`
        footer.footer { background: #2a1322; color: #e9dce2; }
        footer.footer h4 { color: #f0b8cb; font-family: "Playfair Display", serif; font-weight: 500; font-size: 19px; }
        footer.footer p { color: #e9dce2; }
        footer.footer a { color: #f3e8ec; }
        footer.footer a:hover { color: #f0b8cb; }
        footer.footer .footer-sosial a { background: #5c3449; color: #fff; }
        footer.footer .footer-sosial a:hover { background: #8e3a59; }
        footer.footer .copy { color: #c9aebb; border-top: 1px solid #4d2b3f; }
      `}</style>
      <div className="footer-grid">
        <div>
          <h4>Alamat</h4>
          <p>{alamat}</p>
          <p>WA <a href={`https://wa.me/${noWA}`} target="_blank" rel="noreferrer">{tampilWA}</a></p>
          <p>Telepon <a href={`tel:${telepon.replace(/\s/g, "")}`}>{telepon}</a></p>
          <p><a href={`mailto:${email}`}>{email}</a></p>
        </div>

        <div>
          <h4>Menu</h4>
          <Link to="/">Beranda</Link>
          <Link to="/tentang-kami">Tentang Kami</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/testimoni">Testimoni</Link>
          <Link to="/dekorasi-aqiqah">Dekorasi Aqiqah</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/kontak">Kontak</Link>
        </div>

        <div>
          <h4>Jam Operasional</h4>
          <p style={{ whiteSpace: "pre-line" }}>{c.ftJamIsi || "Senin - Sabtu\n07.00 - 21.00 WIB"}</p>
          <p>{c.ftLibur || "Minggu tutup"}</p>
        </div>

        <div>
          <img src="/logo-putih.png" alt="Aqiqah Almeera" className="logo-footer" />
          <p>Aqiqah - Catering - Kambing Guling</p>
          <h4>Ikuti Kami</h4>
          <div className="footer-sosial">
            {sosial.map((s) => ({ ...s, link: c["sos" + s.nama] || s.link })).filter((s) => s.link).map((s) => (
              <a key={s.nama} href={s.link} target="_blank" rel="noreferrer" aria-label={s.nama}>{s.ikon}</a>
            ))}
            <a href={`https://wa.me/${noWA}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
      </div>

      <p className="copy">© 2026 Aqiqah Almeera</p>
    </footer>
  );
}