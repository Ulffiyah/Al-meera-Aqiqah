import { NavLink, Routes, Route, Navigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../lib/AuthContext";
import KelolaDaftar from "./admin/KelolaDaftar";
import KelolaTestimoni from "./admin/KelolaTestimoni";
import Pengaturan from "./admin/Pengaturan";
import ProfilSaya from "./admin/ProfilSaya";
import Ringkasan from "./admin/Ringkasan";
import Blog from "./admin/Blog";
import Halaman from "./admin/Halaman";
import Pengguna from "./admin/Pengguna";

const MENU = [
  { to: "", label: "Ringkasan", roles: ["administrator", "editor", "penulis", "subscriber"], end: true },
  { to: "halaman", label: "Halaman", roles: ["administrator", "editor"] },
  { to: "layanan", label: "Layanan", roles: ["administrator", "editor"] },
  { to: "testimoni", label: "Testimoni", roles: ["administrator", "editor"] },
  { to: "blog", label: "Blog", roles: ["administrator", "editor", "penulis"] },
  { to: "pengaturan", label: "Pengaturan", roles: ["administrator", "editor"] },
  { to: "pengguna", label: "Pengguna", roles: ["administrator"] },
  { to: "profil", label: "Profil Saya", roles: ["administrator", "editor", "penulis", "subscriber"] },
];

const SUDAH_ADA = ["profil", "pengaturan", "layanan", "testimoni", "blog", "halaman", "galeri", "banner", "pengguna"];

const Segera = ({ judul }) => (
  <>
    <h1>{judul}</h1>
    <p>Bagian ini sedang dibangun.</p>
  </>
);

const TEMA = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@400;500&display=swap");
.ad { background: #fffcf8; font-family: Inter, sans-serif; }
.ad .ad-samping { background: #33182a; color: #fff; }
.ad .ad-samping h2 { color: #fff; font-family: "Playfair Display", serif; font-weight: 400; }
.ad .ad-samping nav a { color: #fff; border-radius: 4px; }
.ad .ad-samping nav a.aktif { background: #5c3449; color: #fff; }
.ad .ad-samping .ad-lihat { color: #fff; }
.ad .ad-isi { background: #fffcf8; }
.ad .ad-isi h1, .ad .ad-isi h2, .ad .ad-isi h3 { color: #33182a; font-family: "Playfair Display", serif; font-weight: 400; }
.ad .ad-isi button { background: #7d3b58; border-color: #7d3b58; color: #fff; border-radius: 4px; }
.ad .ad-isi a { color: #7d3b58; }
`;

export default function Admin() {
  const { role, keluar, profil } = useAuth();
  const menuBoleh = MENU.filter((m) => m.roles.includes(role));
  const boleh = (nama) => MENU.find((m) => m.to === nama)?.roles.includes(role);

  useEffect(() => {
    document.body.classList.add("mode-admin");
    return () => document.body.classList.remove("mode-admin");
  }, []);

  return (
    <div className="ad">
      <style>{TEMA}</style>
      <aside className="ad-samping">
        <h2>Almeera</h2>
        <small>{profil?.nama} · {role}</small>
        <nav>
          {menuBoleh.map((m) => (
            <NavLink
              key={m.label}
              to={m.to ? `/admin/${m.to}` : "/admin"}
              end={m.end}
              className={({ isActive }) => (isActive ? "aktif" : "")}
            >
              {m.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="ad-lihat">↗ Lihat Website</Link>
        <button onClick={keluar}>Keluar</button>
      </aside>

      <section className="ad-isi">
        <Routes>
          <Route index element={<Ringkasan />} />
          <Route path="profil" element={<ProfilSaya />} />

          {boleh("pengaturan") && <Route path="pengaturan" element={<Pengaturan />} />}
          {boleh("blog") && <Route path="blog" element={<Blog />} />}
          {boleh("pengguna") && <Route path="pengguna" element={<Pengguna />} />}
          {boleh("halaman") && <Route path="halaman" element={<Halaman />} />}

          {boleh("layanan") && (
            <Route
              path="layanan"
              element={
                <KelolaDaftar
                  judul="Layanan" tabel="layanan" urut="urutan" judulField="judul"
                  fields={[
                    { name: "judul", label: "Judul", type: "text" },
                    { name: "deskripsi", label: "Deskripsi", type: "textarea" },
                    { name: "urutan", label: "Urutan (angka kecil tampil lebih dulu)", type: "number" },
                    { name: "ikon", label: "Ikon", type: "ikon" },
                    { name: "foto_url", label: "Foto (opsional, kalau diisi menggantikan ikon)", type: "foto" },
                  ]}
                />
              }
            />
          )}

          {boleh("testimoni") && (
            <Route
              path="testimoni"
              element={
                <KelolaTestimoni />
              }
            />
          )}

          {boleh("banner") && (
            <Route
              path="banner"
              element={
                <KelolaDaftar
                  judul="Banner Testimoni" tabel="banner_testimoni" urut="urutan" judulField="keterangan"
                  fields={[
                    { name: "keterangan", label: "Keterangan (hanya untuk penanda)", type: "text" },
                    { name: "urutan", label: "Urutan (angka kecil tampil lebih dulu)", type: "number" },
                    { name: "foto_url", label: "Foto banner (geser di bagian atas)", type: "foto" },
                  ]}
                />
              }
            />
          )}

          {boleh("galeri") && (
            <Route
              path="galeri"
              element={
                <KelolaDaftar
                  judul="Galeri Testimoni" tabel="galeri_testimoni" urut="urutan" judulField="keterangan"
                  fields={[
                    { name: "keterangan", label: "Keterangan (misal: Chat Bu Rina)", type: "text" },
                    { name: "urutan", label: "Urutan (angka kecil tampil lebih dulu)", type: "number" },
                    { name: "foto_url", label: "Foto (screenshot testimoni)", type: "foto" },
                  ]}
                />
              }
            />
          )}

          {MENU.filter((m) => m.to && !SUDAH_ADA.includes(m.to)).map((m) =>
            m.roles.includes(role) ? (
              <Route key={m.to} path={m.to} element={<Segera judul={m.label} />} />
            ) : null
          )}

          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </section>
    </div>
  );
}