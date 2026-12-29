import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../lib/AuthContext";
import { supabase } from "../../lib/supabase";

const tgl = (t) =>
  t ? new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "-";

const LABEL = { administrator: "Admin", editor: "Editor", penulis: "Penulis", subscriber: "Subscriber" };

export default function Ringkasan() {
  const { profil, session, role } = useAuth();
  const admin = role === "administrator";
  const staf = admin || role === "editor";
  const penulis = role === "penulis";
  const [d, setD] = useState(null);

  useEffect(() => {
    const id = session.user.id;
    const hitung = (q) => q.then(({ count }) => count ?? 0);
    const artikelQ = () => {
      const q = supabase.from("artikel").select("*", { count: "exact", head: true });
      return penulis ? q.eq("penulis_id", id) : q;
    };

    (async () => {
      const h = { artikelBaru: [], testiBaru: [] };
      if (staf || penulis) {
        [h.terbit, h.draft] = await Promise.all([
          hitung(artikelQ().eq("terbit", true)),
          hitung(artikelQ().eq("terbit", false)),
        ]);
        let q = supabase.from("artikel").select("id,judul,terbit,dibuat").order("dibuat", { ascending: false }).limit(5);
        if (penulis) q = q.eq("penulis_id", id);
        h.artikelBaru = (await q).data ?? [];
      }
      if (staf) {
        [h.layanan, h.testimoni] = await Promise.all([
          hitung(supabase.from("layanan").select("*", { count: "exact", head: true })),
          hitung(supabase.from("testimoni").select("*", { count: "exact", head: true })),
        ]);
        h.testiBaru = (await supabase.from("testimoni").select("id,nama,dibuat").order("dibuat", { ascending: false }).limit(3)).data ?? [];
        const k = await supabase.from("konten").select("value").eq("key", "pengaturan").maybeSingle();
        h.pengaturan = k.data?.value ?? {};
      }
      if (admin) {
        const { data } = await supabase.from("profiles").select("role");
        h.subscriber = (data ?? []).filter((p) => p.role === "subscriber").length;
        h.tim = (data ?? []).length - h.subscriber;
      }
      setD(h);
    })();
  }, [role, session.user.id]);

  const kartu = !d ? [] : [
    ...(staf || penulis ? [["ARTIKEL TERBIT", d.terbit], ["ARTIKEL DRAFT", d.draft]] : []),
    ...(admin ? [["PENGGUNA TIM", d.tim], ["SUBSCRIBER", d.subscriber]]
      : staf ? [["LAYANAN", d.layanan], ["TESTIMONI", d.testimoni]] : []),
  ];

  const cek = d && staf ? [
    ["Nomor WhatsApp", !!d.pengaturan.wa, "/admin/pengaturan"],
    ["Alamat kantor", !!d.pengaturan.alamat, "/admin/pengaturan"],
    ["Deskripsi SEO", !!d.pengaturan.seo_deskripsi, "/admin/pengaturan"],
    [`Layanan (${d.layanan})`, d.layanan > 0, "/admin/layanan"],
    [`Testimoni (${d.testimoni})`, d.testimoni > 0, "/admin/testimoni"],
    ["Artikel terbit", d.terbit > 0, "/admin/blog"],
  ] : [];

  return (
    <div className="rk">
      <style>{css}</style>
      <div className="rk-atas">
        <span>Panel {penulis ? "editorial" : "operasional"} / <b>Ringkasan</b></span>
        <span><i className="rk-tag">{LABEL[role]}</i> <Link className="rk-tombol" to="/admin/profil">Akun saya</Link></span>
      </div>

      <div className="rk-judul">
        <div>
          <span className="rk-label">ALMEERA / DASHBOARD</span>
          <h1>Ringkasan situs</h1>
          <p>Halo, {profil?.nama}! Pantau isi website Almeera.</p>
        </div>
        {admin && <Link className="rk-tombol isi" to="/admin/pengguna">Kelola anggota</Link>}
      </div>

      {!d && <p>Memuat data...</p>}

      <div className="rk-angka">
        {kartu.map(([label, n]) => (
          <section key={label}><span className="rk-label">{label}</span><strong>{n}</strong></section>
        ))}
      </div>

      {d && (staf || penulis) && (
        <section>
          <div className="rk-judul">
            <h2>{penulis ? "Artikel saya" : "Artikel terbaru"}</h2>
            <Link className="rk-tombol" to="/admin/blog">Lihat semua ↗</Link>
          </div>
          <table>
            <thead><tr><th>Judul</th><th>Tanggal</th><th>Status</th></tr></thead>
            <tbody>
              {d.artikelBaru.map((a) => (
                <tr key={a.id}>
                  <td><b>{a.judul}</b></td>
                  <td>{tgl(a.dibuat)}</td>
                  <td><i className={a.terbit ? "rk-tag hijau" : "rk-tag"}>{a.terbit ? "Terbit" : "Draft"}</i></td>
                </tr>
              ))}
            </tbody>
          </table>
          {d.artikelBaru.length === 0 && <p>Belum ada artikel.</p>}
        </section>
      )}

      {d && staf && (
        <div className="rk-dua">
          <section>
            <h2>Kelengkapan website</h2>
            {cek.map(([label, ok, to]) => (
              <div className="rk-baris" key={label}>
                <Link to={to}>{label}</Link>
                <i className={ok ? "rk-tag hijau" : "rk-tag"}>{ok ? "Lengkap" : "Belum"}</i>
              </div>
            ))}
          </section>
          <section>
            <h2>Testimoni terbaru</h2>
            {d.testiBaru.map((t) => (
              <div className="rk-baris" key={t.id}><b>{t.nama}</b><span>{tgl(t.dibuat)}</span></div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}

const css = `
.rk { display: flex; flex-direction: column; gap: 14px; max-width: 900px; font-size: 13px; color: #5c4a52; }
.rk h1 { font-size: 34px; margin: 4px 0; }
.rk h2 { font-size: 21px; margin: 0 0 8px; }
.rk p { margin: 0; }
.rk i { font-style: normal; }
.rk section { background: #fffdfa; border: 1px solid #eadfd8; border-radius: 6px; padding: 14px; overflow-x: auto; }
.rk-atas, .rk-judul, .rk-baris { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
.rk-atas { border-bottom: 1px solid #efe4da; padding-bottom: 12px; }
.rk-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 1.5px; color: #8e3a59; }
.rk-angka { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.rk strong { display: block; font: 28px "Playfair Display", serif; color: #33182a; margin-top: 8px; }
.ad .ad-isi .rk a.rk-tombol { display: inline-block; border: 1px solid #e6d9d0; border-radius: 4px; padding: 8px 12px; background: #fff; color: #33182a; font-size: 12px; font-weight: 600; text-decoration: none; }
.ad .ad-isi .rk a.rk-tombol.isi { background: #7d3b58; color: #fff; }
.rk table { width: 100%; border-collapse: collapse; }
.rk th, .rk td { text-align: left; padding: 9px 8px; border-bottom: 1px solid #efe4da; }
.rk th { background: #f8f2ea; font-size: 11px; }
.rk-tag { display: inline-block; border-radius: 20px; padding: 3px 9px; font-size: 10px; font-weight: 600; background: #f1dfe7; color: #7d3b58; }
.rk-tag.hijau { background: #e0eee5; color: #2f6b4a; }
.rk-dua { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; }
.rk-baris { padding: 9px 0; border-bottom: 1px solid #efe4da; }
/* jarak lebih lega */
.rk { max-width: 1140px; margin: 0 auto; padding: 16px 0; gap: 24px; font-size: 14px; }
.rk section { padding: 24px; border-radius: 16px; box-shadow: 0 1px 4px rgba(51, 24, 42, 0.06); }
.rk > .rk-judul { padding: 32px; border: 1px solid #eadfd8; border-radius: 16px; background: linear-gradient(120deg, #fffdfa, #f8ebef); }
.rk-angka { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.rk strong { font-size: 32px; margin-top: 12px; }
.rk h2 { margin-bottom: 14px; }
.rk th, .rk td { padding: 14px 12px; }
.rk-dua { gap: 24px; }
.rk-baris { padding: 14px 0; }
.ad .ad-isi { padding: 32px 40px; }
`;
