import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../lib/AuthContext";

const ROLE = [
  ["administrator", "Administrator", "Akses penuh: mengelola akun dan role, pengaturan, semua konten dan blog."],
  ["editor", "Editor", "Mengubah halaman, layanan, testimoni, pengaturan, dan semua artikel blog. Tidak bisa mengelola akun."],
  ["penulis", "Penulis", "Hanya menulis dan mengelola artikel blog miliknya sendiri."],
  ["subscriber", "Subscriber", "Hanya bisa melihat ringkasan dan mengubah profil sendiri."],
];

export default function Pengguna() {
  const { profil } = useAuth();
  const [daftar, setDaftar] = useState([]);
  const [edit, setEdit] = useState({});
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(true);

  const muat = async () => {
    const { data, error } = await supabase.rpc("daftar_pengguna");
    if (error) setPesan("Gagal memuat: " + error.message);
    else setDaftar(data ?? []);
    setLoading(false);
  };
  useEffect(() => { muat(); }, []);

  const ubah = (id, kolom, nilai) =>
    setEdit((e) => ({ ...e, [id]: { ...e[id], [kolom]: nilai } }));

  const simpan = async (u) => {
    const e = edit[u.id] ?? {};
    const nama = (e.nama ?? u.nama ?? "").trim();
    const role = e.role ?? u.role;
    const { data, error } = await supabase
      .from("profiles").update({ nama, role }).eq("id", u.id).select();
    if (error) setPesan("Gagal menyimpan: " + error.message);
    else if (!data?.length) setPesan("Tidak ada yang berubah (ditolak oleh aturan akses).");
    else {
      setPesan(`Tersimpan: ${nama} (${role})`);
      setEdit((x) => { const y = { ...x }; delete y[u.id]; return y; });
      muat();
    }
  };

  return (
    <>
      <h1>Pengguna</h1>
      <p>Kelola akun dan role. Akun baru dibuat di dashboard Supabase, lalu role-nya diatur di sini.</p>
      {pesan && <p className="pg-pesan">{pesan}</p>}

      {loading ? <p>Memuat...</p> : (
        <div className="pg-tabel-wrap">
          <table className="pg-tabel">
            <thead>
              <tr><th>Nama</th><th>Email</th><th>Role</th><th></th></tr>
            </thead>
            <tbody>
              {daftar.map((u) => {
                const sendiri = u.id === profil?.id;
                const e = edit[u.id] ?? {};
                const berubah = e.nama !== undefined || e.role !== undefined;
                return (
                  <tr key={u.id}>
                    <td>
                      <input value={e.nama ?? u.nama ?? ""} onChange={(x) => ubah(u.id, "nama", x.target.value)} />
                    </td>
                    <td>{u.email}</td>
                    <td>
                      <select
                        value={e.role ?? u.role ?? "subscriber"}
                        onChange={(x) => ubah(u.id, "role", x.target.value)}
                        disabled={sendiri}
                        title={sendiri ? "Role akun sendiri tidak bisa diubah di sini" : ""}
                      >
                        {ROLE.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                    </td>
                    <td>
                      <button disabled={!berubah} onClick={() => simpan(u)}>Simpan</button>
                      {sendiri && <small> (Anda)</small>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <h2>Hak akses tiap role</h2>
      <div className="pg-role">
        {ROLE.map(([v, l, d]) => (
          <article key={v}><h3>{l}</h3><p>{d}</p></article>
        ))}
      </div>
    </>
  );
}