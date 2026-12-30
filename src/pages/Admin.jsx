import TambahPengguna from "./admin/TambahPengguna";
import Konsultasi from "./admin/Konsultasi";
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
import Review from "./admin/Review";

const MENU = [
  { to: "konsultasi", label: "Konsultasi", roles: ["administrator", "editor"] },
  { to: "", label: "Ringkasan", roles: ["administrator", "editor", "penulis", "subscriber"], end: true },
  { to: "halaman", label: "Halaman", roles: ["administrator", "editor"] },
  { to: "layanan", label: "Layanan", roles: ["administrator", "editor"] },
  { to: "testimoni", label: "Testimoni", roles: ["administrator", "editor"] },
  { to: "blog", label: "Blog", roles: ["administrator", "editor", "penulis"] },
  { to: "pengaturan", label: "Pengaturan", roles: ["administrator", "editor"] },
  { to: "pengguna", label: "Pengguna", roles: ["administrator"] },
  { to: "profil", label: "Profil Saya", roles: ["administrator", "editor", "penulis", "subscriber"] },
  { to: "review", label: "Review Artikel", roles: ["subscriber"] },
];

const SUDAH_ADA = ["konsultasi", "profil", "pengaturan", "layanan", "testimoni", "blog", "halaman", "galeri", "banner", "pengguna", "review"];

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
.ad .ad-samping nav { display: flex; flex-direction: column; flex-wrap: nowrap; gap: 18px; }
.ad .ad-samping nav div { display: flex; flex-direction: column; gap: 2px; }
.ad .ad-samping nav p { margin: 0 0 6px 12px; font-size: 12px; color: #c9aebb; }
.ad .ad-samping nav a { display: flex; align-items: center; gap: 10px; margin: 0; padding: 9px 12px; border-radius: 8px; color: #fff; font-size: 14px; }
.ad .ad-samping nav a svg { flex-shrink: 0; }
.ad .ad-samping nav a.aktif { background: #5c3449; }
`;

const GRUP = [["Utama", [""]], ["Konten", ["konsultasi", "halaman", "layanan", "testimoni", "blog", "review"]], ["Sistem", ["pengguna", "pengaturan", "profil"]]];
const NAMA = { halaman: "Halaman situs", blog: "Artikel", pengguna: "Pengguna & peran" };
const IKON = {
  konsultasi: "M3 5h18v14H3zM3 6l9 7 9-7",
  "": "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",
  halaman: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8",
  layanan: "M3 7h18v13H3zM8 7V4h8v3",
  testimoni: "M4 4h16v13H9l-5 4z",
  blog: "M4 20l4-1L20 7l-3-3L5 16z",
  pengguna: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 4a4 4 0 010 7M18 14a7 7 0 014 7",
  pengaturan: "M4 6h16M4 12h16M4 18h16M9 4v4M15 10v4M7 16v4",
  profil: "M12 12a5 5 0 100-10 5 5 0 000 10zM4 22a8 8 0 0116 0",
  review: "M4 12l5 5L20 6",
};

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
        <h2>✦ Almeera</h2>
        <small>{role === "penulis" ? "Ruang Editorial" : "Panel Operasional"}</small>
        <nav>
          {GRUP.map(([judul, daftar]) => {
            const isi = menuBoleh.filter((m) => daftar.includes(m.to));
            return isi.length > 0 && (
              <div key={judul}>
                <p>{judul}</p>
                {isi.map((m) => (
                  <NavLink key={m.label} to={m.to ? `/admin/${m.to}` : "/admin"} end={m.end}
                    className={({ isActive }) => (isActive ? "aktif" : "")}>
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                      <path d={IKON[m.to]} />
                    </svg>
                    {NAMA[m.to] || m.label}
                  </NavLink>
                ))}
              </div>
            );
          })}
        </nav>
        <small>{profil?.nama} · {role}</small>
        <Link to="/" className="ad-lihat">↗ Lihat situs</Link>
        <button onClick={keluar}>Keluar</button>
      </aside>

      <section className="ad-isi">
        <Routes>
          <Route index element={<Ringkasan />} />
          <Route path="profil" element={<ProfilSaya />} />
          {boleh("konsultasi") && <Route path="konsultasi" element={<Konsultasi />} />}
          {boleh("review") && <Route path="review" element={<Review />} />}
          {boleh("pengaturan") && <Route path="pengaturan" element={<Pengaturan />} />}
          {boleh("blog") && <Route path="blog" element={<Blog />} />}
          {boleh("pengguna") && <Route path="pengguna" element={<><TambahPengguna /><Pengguna /></>} />}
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

