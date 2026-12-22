import { useState } from "react";
import { useAuth } from "../../lib/AuthContext";
import { supabase } from "../../lib/supabase";

const HAK = {
  administrator: "Mengelola seluruh isi website, semua artikel, dan semua akun pengguna.",
  editor: "Mengubah halaman, layanan, testimoni, pengaturan, dan semua artikel.",
  penulis: "Menulis dan mengelola artikel milik sendiri.",
  subscriber: "Hanya dapat melihat dan mengubah profil sendiri.",
};

export default function ProfilSaya() {
  const { profil, session, role } = useAuth();

  const [nama, setNama] = useState(profil?.nama ?? "");
  const [pesanNama, setPesanNama] = useState({ teks: "", ok: true });
  const [prosesNama, setProsesNama] = useState(false);

  const [baru, setBaru] = useState("");
  const [ulang, setUlang] = useState("");
  const [pesanPw, setPesanPw] = useState({ teks: "", ok: true });
  const [prosesPw, setProsesPw] = useState(false);

  const inisial = (profil?.nama || session?.user.email || "?").trim().charAt(0).toUpperCase();
  const tanggal = profil?.dibuat
    ? new Date(profil.dibuat).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
    : "-";

  const simpanNama = async (e) => {
    e.preventDefault();
    if (!nama.trim()) return setPesanNama({ teks: "Nama tidak boleh kosong.", ok: false });
    setProsesNama(true);
    // Catatan: role tidak diubah di sini, hanya kolom nama
    const { error } = await supabase.from("profiles").update({ nama: nama.trim() }).eq("id", session.user.id);
    setProsesNama(false);
    setPesanNama(
      error
        ? { teks: "Gagal menyimpan: " + error.message, ok: false }
        : { teks: "Nama tersimpan. Muat ulang halaman untuk melihatnya di menu samping.", ok: true }
    );
  };

  const gantiPassword = async (e) => {
    e.preventDefault();
    if (baru.length < 6) return setPesanPw({ teks: "Password minimal 6 karakter.", ok: false });
    if (baru !== ulang) return setPesanPw({ teks: "Konfirmasi password tidak sama.", ok: false });
    setProsesPw(true);
    const { error } = await supabase.auth.updateUser({ password: baru });
    setProsesPw(false);
    if (error) return setPesanPw({ teks: "Gagal: " + error.message, ok: false });
    setBaru("");
    setUlang("");
    setPesanPw({ teks: "Password berhasil diganti.", ok: true });
  };

  return (
    <>
      <h1>Profil Saya</h1>

      <div className="pf-kartu pf-atas">
        <div className="pf-avatar">{inisial}</div>
        <div>
          <h2>{profil?.nama}</h2>
          <p>{session?.user.email}</p>
          <span className={`pf-lencana ${role}`}>{role}</span>
        </div>
      </div>

      <div className="pf-kartu">
        <h3>Informasi Akun</h3>
        <dl className="pf-info">
          <dt>Email</dt><dd>{session?.user.email}</dd>
          <dt>Role</dt><dd>{role}</dd>
          <dt>Hak akses</dt><dd>{HAK[role]}</dd>
          <dt>Akun dibuat</dt><dd>{tanggal}</dd>
        </dl>
      </div>

      <form className="pf-kartu ad-form" onSubmit={simpanNama}>
        <h3>Ubah Nama</h3>
        <label>
          Nama tampilan
          <input value={nama} onChange={(e) => setNama(e.target.value)} />
        </label>
        <button type="submit" disabled={prosesNama}>{prosesNama ? "Menyimpan..." : "Simpan Nama"}</button>
        {pesanNama.teks && <p className={pesanNama.ok ? "ad-pesan" : "pf-salah"}>{pesanNama.teks}</p>}
      </form>

      <form className="pf-kartu ad-form" onSubmit={gantiPassword}>
        <h3>Ganti Password</h3>
        <label>
          Password baru
          <input type="password" value={baru} onChange={(e) => setBaru(e.target.value)} autoComplete="new-password" />
        </label>
        <label>
          Ulangi password baru
          <input type="password" value={ulang} onChange={(e) => setUlang(e.target.value)} autoComplete="new-password" />
        </label>
        <button type="submit" disabled={prosesPw}>{prosesPw ? "Menyimpan..." : "Ganti Password"}</button>
        {pesanPw.teks && <p className={pesanPw.ok ? "ad-pesan" : "pf-salah"}>{pesanPw.teks}</p>}
      </form>
    </>
  );
}