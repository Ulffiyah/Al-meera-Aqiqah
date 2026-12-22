import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../lib/AuthContext";
import { supabase } from "../../lib/supabase";

const HAK = {
  administrator: "Mengelola seluruh isi website, semua artikel, dan semua akun pengguna.",
  editor: "Mengubah halaman, layanan, testimoni, pengaturan, dan semua artikel.",
  penulis: "Menulis dan mengelola artikel milik sendiri.",
  subscriber: "Hanya dapat melihat dan mengubah profil sendiri.",
};

const tgl = (t) =>
  t ? new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "-";

export default function Ringkasan() {
  const { profil, session, role } = useAuth();
  const staf = role === "administrator" || role === "editor";
  const penulis = role === "penulis";
  const [d, setD] = useState(null);

  useEffect(() => {
    const id = session.user.id;
    const hitung = (q) => q.then(({ count }) => count ?? 0);
    const artikelQ = () => {
      let q = supabase.from("artikel").select("*", { count: "exact", head: true });
      return penulis ? q.eq("penulis_id", id) : q;
    };

    (async () => {
      const hasil = {};
      if (staf || penulis) {
        [hasil.terbit, hasil.draft] = await Promise.all([
          hitung(artikelQ().eq("terbit", true)),
          hitung(artikelQ().eq("terbit", false)),
        ]);
        let aq = supabase.from("artikel").select("id,judul,terbit,dibuat").order("dibuat", { ascending: false }).limit(5);
        if (penulis) aq = aq.eq("penulis_id", id);
        hasil.artikelBaru = (await aq).data ?? [];
      }
      if (staf) {
        [hasil.layanan, hasil.testimoni] = await Promise.all([
          hitung(supabase.from("layanan").select("*", { count: "exact", head: true })),
          hitung(supabase.from("testimoni").select("*", { count: "exact", head: true })),
        ]);
        hasil.testiBaru =
          (await supabase.from("testimoni").select("id,nama,isi,dibuat").order("dibuat", { ascending: false }).limit(5)).data ?? [];
        const k = await supabase.from("konten").select("value,diubah").eq("key", "pengaturan").maybeSingle();
        hasil.pengaturan = k.data?.value ?? {};
        hasil.diubah = k.data?.diubah ?? null;
      }
      if (role === "administrator") {
        const { data } = await supabase.from("profiles").select("role");
        const per = { administrator: 0, editor: 0, penulis: 0, subscriber: 0 };
        (data ?? []).forEach((p) => (per[p.role] = (per[p.role] ?? 0) + 1));
        hasil.pengguna = { total: data?.length ?? 0, per };
      }
      setD(hasil);
    })();
  }, [role, session.user.id]);

  const hariIni = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const pintasan = [];
  if (staf || penulis) pintasan.push(["Tulis Artikel", "/admin/blog"]);
  if (staf) {
    pintasan.push(["Tambah Layanan", "/admin/layanan"], ["Tambah Testimoni", "/admin/testimoni"], ["Ubah Nomor WhatsApp", "/admin/pengaturan"]);
  }
  pintasan.push(["Profil Saya", "/admin/profil"]);

  const cek = d && staf
    ? [
        ["Nomor WhatsApp sudah diisi", !!d.pengaturan.wa, "/admin/pengaturan"],
        ["Alamat kantor sudah diisi", !!d.pengaturan.alamat, "/admin/pengaturan"],
        ["Deskripsi SEO sudah diisi", !!d.pengaturan.seo_deskripsi, "/admin/pengaturan"],
        ["Minimal 1 layanan", d.layanan > 0, "/admin/layanan"],
        ["Minimal 1 testimoni", d.testimoni > 0, "/admin/testimoni"],
        ["Minimal 1 artikel terbit", d.terbit > 0, "/admin/blog"],
      ]
    : [];
  const selesai = cek.filter((c) => c[1]).length;

  return (
    <>
      <h1>Ringkasan</h1>
      <p className="rm-sapa">
        Halo, <strong>{profil?.nama}</strong>! <span>{hariIni}</span>
      </p>

      {!d && <p>Memuat data...</p>}

      {d && (
        <>
          {/* STATISTIK */}
          {(staf || penulis) && (
            <div className="ad-kartu-baris rm-stat">
              <Link to="/admin/blog" className="ad-kartu">
                <b>{d.terbit}</b><span>Artikel terbit</span>
              </Link>
              <Link to="/admin/blog" className="ad-kartu">
                <b>{d.draft}</b><span>Artikel draft</span>
              </Link>
              {staf && (
                <>
                  <Link to="/admin/layanan" className="ad-kartu"><b>{d.layanan}</b><span>Layanan</span></Link>
                  <Link to="/admin/testimoni" className="ad-kartu"><b>{d.testimoni}</b><span>Testimoni</span></Link>
                </>
              )}
              {role === "administrator" && (
                <Link to="/admin/pengguna" className="ad-kartu"><b>{d.pengguna.total}</b><span>Pengguna</span></Link>
              )}
            </div>
          )}

          {/* PINTASAN */}
          <section className="pf-kartu rm-kotak">
            <h3>Pintasan Cepat</h3>
            <div className="rm-pintasan">
              {pintasan.map(([label, to]) => (
                <Link key={label} to={to}>{label}</Link>
              ))}
              <a href="/" target="_blank" rel="noreferrer">Lihat Website ↗</a>
            </div>
          </section>

          {/* CEK KELENGKAPAN */}
          {staf && (
            <section className="pf-kartu rm-kotak">
              <h3>Kelengkapan Website <small>({selesai}/{cek.length} selesai)</small></h3>
              <div className="rm-bar"><i style={{ width: `${(selesai / cek.length) * 100}%` }} /></div>
              <ul className="rm-cek">
                {cek.map(([label, ok, to]) => (
                  <li key={label} className={ok ? "ok" : ""}>
                    <span>{ok ? "✓" : "○"}</span>
                    {ok ? label : <Link to={to}>{label}</Link>}
                  </li>
                ))}
              </ul>
              <p className="rm-kecil">Pengaturan terakhir diubah: {tgl(d.diubah)}</p>
            </section>
          )}

          {/* AKTIVITAS */}
          {(staf || penulis) && (
            <div className="rm-dua">
              <section className="pf-kartu rm-kotak">
                <h3>{penulis ? "Artikel Saya" : "Artikel Terbaru"}</h3>
                {d.artikelBaru.length === 0 && <p className="rm-kecil">Belum ada artikel.</p>}
                <ul className="rm-daftar">
                  {d.artikelBaru.map((a) => (
                    <li key={a.id}>
                      <div><b>{a.judul}</b><small>{tgl(a.dibuat)}</small></div>
                      <span className={a.terbit ? "rm-tag terbit" : "rm-tag"}>{a.terbit ? "Terbit" : "Draft"}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {staf && (
                <section className="pf-kartu rm-kotak">
                  <h3>Testimoni Terbaru</h3>
                  {d.testiBaru.length === 0 && <p className="rm-kecil">Belum ada testimoni.</p>}
                  <ul className="rm-daftar">
                    {d.testiBaru.map((t) => (
                      <li key={t.id}>
                        <div><b>{t.nama}</b><small>{(t.isi || "").slice(0, 60)}{(t.isi || "").length > 60 ? "…" : ""}</small></div>
                        <small>{tgl(t.dibuat)}</small>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* RINCIAN PENGGUNA */}
          {role === "administrator" && (
            <section className="pf-kartu rm-kotak">
              <h3>Pengguna per Role</h3>
              <div className="rm-role">
                {Object.entries(d.pengguna.per).map(([r, n]) => (
                  <div key={r}><b>{n}</b><span>{r}</span></div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* AKUN */}
      <section className="pf-kartu rm-kotak">
        <h3>Akun Saya</h3>
        <p>Role: <span className={`pf-lencana ${role}`}>{role}</span></p>
        <p className="rm-kecil">{HAK[role]}</p>
        <Link to="/admin/profil" className="rm-link">Buka Profil Saya →</Link>
      </section>
    </>
  );
}