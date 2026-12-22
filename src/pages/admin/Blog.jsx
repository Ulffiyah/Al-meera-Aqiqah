import { useEffect, useState } from "react";
import { useAuth } from "../../lib/AuthContext";
import { supabase } from "../../lib/supabase";

const buatSlug = (t) =>
  t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const KOSONG = { judul: "", slug: "", ringkasan: "", isi: "", foto_url: "", terbit: false };

export default function Blog() {
  const { session, role } = useAuth();
  const staf = role === "administrator" || role === "editor";
  const [data, setData] = useState([]);
  const [form, setForm] = useState(KOSONG);
  const [editId, setEditId] = useState(null);
  const [slugManual, setSlugManual] = useState(false);
  const [pesan, setPesan] = useState({ teks: "", ok: true });
  const [proses, setProses] = useState(false);

  const muat = async () => {
    let q = supabase.from("artikel").select("*").order("dibuat", { ascending: false });
    if (!staf) q = q.eq("penulis_id", session.user.id); // penulis hanya melihat miliknya
    const { data, error } = await q;
    if (error) setPesan({ teks: "Gagal memuat: " + error.message, ok: false });
    else setData(data);
  };
  useEffect(() => { muat(); }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const ubahJudul = (v) => {
    setForm((f) => ({ ...f, judul: v, slug: slugManual ? f.slug : buatSlug(v) }));
  };

  const unggah = async (file) => {
    if (!file) return;
    setProses(true);
    const aman = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `artikel/${Date.now()}-${aman}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) setPesan({ teks: "Gagal unggah foto: " + error.message, ok: false });
    else set("foto_url", supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
    setProses(false);
  };

  const simpan = async (e) => {
    e.preventDefault();
    if (!form.judul.trim()) return setPesan({ teks: "Judul wajib diisi.", ok: false });
    const slug = buatSlug(form.slug || form.judul);
    if (!slug) return setPesan({ teks: "Slug tidak valid.", ok: false });

    setProses(true);
    const isi = { ...form, slug };
    const { error } = editId
      ? await supabase.from("artikel").update(isi).eq("id", editId)
      : await supabase.from("artikel").insert(isi); // penulis_id terisi otomatis (auth.uid())
    setProses(false);

    if (error) {
      const dobel = error.message.includes("duplicate") || error.code === "23505";
      return setPesan({
        teks: dobel ? "Slug sudah dipakai artikel lain, ubah slug-nya." : "Gagal menyimpan: " + error.message,
        ok: false,
      });
    }
    setPesan({ teks: form.terbit ? "Artikel diterbitkan." : "Draft tersimpan.", ok: true });
    setForm(KOSONG);
    setEditId(null);
    setSlugManual(false);
    muat();
  };

  const mulaiEdit = (a) => {
    setEditId(a.id);
    setSlugManual(true);
    setForm({
      judul: a.judul,
      slug: a.slug,
      ringkasan: a.ringkasan ?? "",
      isi: a.isi ?? "",
      foto_url: a.foto_url ?? "",
      terbit: a.terbit,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hapus = async (a) => {
    if (!window.confirm(`Hapus artikel "${a.judul}"?`)) return;
    const { error } = await supabase.from("artikel").delete().eq("id", a.id);
    if (error) setPesan({ teks: "Gagal menghapus: " + error.message, ok: false });
    else muat();
  };

  const ubahStatus = async (a) => {
    const { error } = await supabase.from("artikel").update({ terbit: !a.terbit }).eq("id", a.id);
    if (error) setPesan({ teks: "Gagal: " + error.message, ok: false });
    else muat();
  };

  return (
    <>
      <h1>Blog</h1>
      {!staf && <p className="rm-kecil">Kamu hanya melihat dan mengelola artikel milikmu sendiri.</p>}

      <form className="ad-form" onSubmit={simpan}>
        <h3>{editId ? "Ubah artikel" : "Tulis artikel baru"}</h3>

        <label>
          Judul
          <input value={form.judul} onChange={(e) => ubahJudul(e.target.value)} required />
        </label>

        <label>
          Slug (alamat artikel)
          <input
            value={form.slug}
            onChange={(e) => { setSlugManual(true); set("slug", e.target.value); }}
          />
          <small className="rm-kecil">/blog/{buatSlug(form.slug || form.judul) || "..."}</small>
        </label>

        <label>
          Ringkasan (tampil di daftar blog dan hasil pencarian)
          <textarea rows="3" value={form.ringkasan} onChange={(e) => set("ringkasan", e.target.value)} />
        </label>

        <label>
          Isi artikel
          <textarea className="ad-isi-besar" rows="12" value={form.isi} onChange={(e) => set("isi", e.target.value)} />
        </label>

        <label>
          Foto utama
          {form.foto_url && <img className="ad-pratinjau" src={form.foto_url} alt="" />}
          <input type="file" accept="image/*" onChange={(e) => unggah(e.target.files[0])} />
        </label>

        <label className="ad-centang">
          <input type="checkbox" checked={form.terbit} onChange={(e) => set("terbit", e.target.checked)} />
          Terbitkan (kalau tidak dicentang, disimpan sebagai draft)
        </label>

        <div className="ad-baris">
          <button type="submit" disabled={proses}>
            {proses ? "Memproses..." : editId ? "Simpan Perubahan" : "Simpan"}
          </button>
          {editId && (
            <button
              type="button"
              className="ad-batal"
              onClick={() => { setEditId(null); setForm(KOSONG); setSlugManual(false); }}
            >
              Batal
            </button>
          )}
        </div>

        {pesan.teks && <p className={pesan.ok ? "ad-pesan" : "pf-salah"}>{pesan.teks}</p>}
      </form>

      <div className="ad-daftar">
        {data.length === 0 && <p>Belum ada artikel.</p>}
        {data.map((a) => (
          <article className="ad-item" key={a.id}>
            {a.foto_url ? <img src={a.foto_url} alt="" /> : <div className="ad-nofoto">Tanpa foto</div>}
            <div>
              <h4>
                {a.judul}{" "}
                <span className={a.terbit ? "rm-tag terbit" : "rm-tag"}>{a.terbit ? "Terbit" : "Draft"}</span>
              </h4>
              <p>{a.ringkasan || (a.isi || "").slice(0, 100)}</p>
              <div className="ad-baris">
                <button onClick={() => mulaiEdit(a)}>Ubah</button>
                <button className="ad-batal" onClick={() => ubahStatus(a)}>
                  {a.terbit ? "Jadikan draft" : "Terbitkan"}
                </button>
                <button className="ad-bahaya" onClick={() => hapus(a)}>Hapus</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}