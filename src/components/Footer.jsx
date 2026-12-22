import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaWhatsapp } from "react-icons/fa";

// ===== ISI DATA FOOTER DI SINI =====
const alamat = "Jl. Flores No.28B, RT.2/RW.15, Rawapasung, Sidanegara, Kec. Cilacap Tengah, Kabupaten Cilacap, Jawa Tengah 53223";
const noWA = "6282121240025";          // format 62..., tanpa + dan spasi
const tampilWA = "+62 821-2124-0025";  // tulisan yang tampil
const telepon = "0282 5566911";
const email = "aqiqahalmeera@gmail.com";

// Isi link akun Anda. Yang dikosongkan ("") tidak akan tampil.
const sosial = [
  { nama: "Facebook", ikon: <FaFacebookF />, link: "" },
  { nama: "Instagram", ikon: <FaInstagram />, link: "" },
  { nama: "YouTube", ikon: <FaYoutube />, link: "" },
  { nama: "TikTok", ikon: <FaTiktok />, link: "" },
];
// ====================================

export default function Footer() {
  return (
    <footer className="footer">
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
          <Link to="/blog">Blog</Link>
          <Link to="/kontak">Kontak</Link>
        </div>

        <div>
          <h4>Jam Operasional</h4>
          <p>Senin - Sabtu<br />07.00 - 21.00 WIB</p>
          <p>Minggu tutup</p>
        </div>

        <div>
          <img src="/logo-putih.png" alt="Aqiqah Almeera" className="logo-footer" />
          <p>Aqiqah - Catering - Kambing Guling</p>
          <h4>Ikuti Kami</h4>
          <div className="footer-sosial">
            {sosial.filter((s) => s.link).map((s) => (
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