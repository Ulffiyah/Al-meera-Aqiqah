import { useEffect, useState } from "react";
import { useAuth } from "../../lib/AuthContext";
import { supabase } from "../../lib/supabase";

const buatSlug = (t) =>
  t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const KATEGORI = ["Panduan Aqiqah", "Hidangan", "Dekorasi", "Persiapan Acara", "Kisah Keluarga"];
const KOSONG = {
  judul: "", slug: "", ringkasan: "", isi: "", foto_url: "", terbit: false,
  kategori: "", tag: "", meta_judul: "", meta_deskripsi: "",
};

export default function Blog() {
  const { session, role } = useAuth();
  const staf = role === "administrator" || role === "editor";
  const [data, setData] = useState([]);
  const [form, setForm] = useState(KOSONG);
  const [editId, setEditId] = useState(null);
  const [buka, setBuka] = useState(false);
  const [slugManual, setSlugManual] = useState(false);
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);

  const muat = async () => {
    let q = supabase.from("artikel").select("*").order("dibuat", { ascending: false });
    if (!staf) q = q.eq("penulis_id", session.user.id);
    const { data, error } = await q;
    if (error) setPesan("Gagal memuat: " + error.message);
    else setData(data);
  };
  useEffect(() => { muat(); }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const ubahJudul = (v) => setForm((f) => ({ ...f, judul: v, slug: slugManual ? f.slug : buatSlug(v) }));
  const kata = form.isi.trim() ? form.isi.trim().split(/\s+/).length : 0;
  const menit = Math.max(1, Math.ceil(kata / 200));

  const bukaEditor = (a) => {
    setEditId(a?.id ?? null);
    setSlugManual(!!a);
    setForm(a ? Object.fromEntries(Object.keys(KOSONG).map((k) => [k, a[k] ?? KOSONG[k]])) : KOSONG);
    setPesan("");
    setBuka(true);
    window.scrollTo({ top: 0 });
  };

  const tutup = () => {
    setBuka(false);
    setPesan("");
  };

  const unggah = async (file) => {
    if (!file) return;
    setProses(true);
    const aman = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `artikel/${Date.now()}-${aman}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) setPesan("Gagal unggah foto: " + error.message);
    else set("foto_url", supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
    setProses(false);
  };

  const simpan = async (terbit) => {
    if (!form.judul.trim()) return setPesan("Judul wajib diisi.");
    const slug = buatSlug(form.slug || form.judul);
    if (!slug) return setPesan("Slug tidak valid.");
    setProses(true);
    const isi = { ...form, slug, terbit };
    const { error } = editId
      ? await supabase.from("artikel").update(isi).eq("id", editId)
      : await supabase.from("artikel").insert(isi);
    setProses(false);
    if (error) {
      return setPesan(error.code === "23505" ? "Slug sudah dipakai artikel lain." : "Gagal menyimpan: " + error.message);
    }
    setBuka(false);
    setPesan(terbit ? "Artikel diterbitkan ✓" : "Draft tersimpan ✓");
    muat();
  };

  const hapus = async (a) => {
    if (!window.confirm(`Hapus artikel "${a.judul}"?`)) return;
    const { error } = await supabase.from("artikel").delete().eq("id", a.id);
    if (error) setPesan("Gagal menghapus: " + error.message);
    else muat();
  };

  // Dipanggil sebagai fungsi supaya kursor tidak lepas saat mengetik
  const isian = (label, nama, maks, contoh, baris) => (
    <label>
      {label}
      {baris ? (
        <textarea rows={baris} maxLength={maks} placeholder={contoh} value={form[nama]} onChange={(e) => set(nama, e.target.value)} />
      ) : (
        <input maxLength={maks} placeholder={contoh} value={form[nama]}
          onChange={(e) => (nama === "judul" ? ubahJudul(e.target.value) : set(nama, e.target.value))} />
      )}
      {maks && <small>{form[nama].length}/{maks}</small>}
    </label>
  );

  return (
    <div className="ab">
      <style>{css}</style>

      <header>
        <div>
          <span className="ab-label">{staf ? "KONTEN SITUS" : "RUANG EDITORIAL"}</span>
          <h1>{buka ? (editId ? "Ubah artikel" : "Artikel baru") : "Artikel"}</h1>
          <p>{buka ? "Bagikan cerita dan panduan aqiqah untuk keluarga." : `${data.length} artikel`}</p>
        </div>
        {buka ? (
          <div className="ab-aksi">
            <button className="garis" onClick={tutup}>Kembali</button>
            <button className="garis" disabled={proses} onClick={() => simpan(false)}>Simpan draft</button>
            {staf && <button disabled={proses} onClick={() => simpan(true)}>Terbitkan</button>}
          </div>
        ) : (
          <button onClick={() => bukaEditor()}>+ Tulis artikel</button>
        )}
      </header>

      {pesan && <p className="ab-pesan">{pesan}</p>}

      {buka ? (
        <div className="ab-editor">
          <div className="ab-kolom">
            <section>
              {isian("Judul artikel", "judul", 200, "Contoh: Persiapan aqiqah di rumah")}
              <label>Slug
                <span className="ab-slug">
                  <b>/blog/</b>
                  <input value={form.slug} placeholder="slug-artikel"
                    onChange={(e) => { setSlugManual(true); set("slug", e.target.value); }} />
                </span>
              </label>
              {isian("Ringkasan", "ringkasan", 320, "Satu atau dua kalimat pembuka untuk kartu artikel...", 3)}
            </section>
            <section>
              {isian("Isi artikel", "isi", undefined, "Mulai menulis: waktu aqiqah, pilihan menu, ide dekorasi...", 20)}
              <small>{kata} kata · {form.isi.length} karakter · ±{menit} menit baca</small>
            </section>
          </div>

          <div className="ab-kolom">
            <section>
              <h3>Pengaturan artikel</h3>
              <label>Kategori
                <select value={form.kategori} onChange={(e) => set("kategori", e.target.value)}>
                  <option value="">Tanpa kategori</option>
                  {KATEGORI.map((k) => <option key={k}>{k}</option>)}
                </select>
              </label>
              {isian("Tag (pisahkan dengan koma)", "tag", undefined, "aqiqah, nasi box, dekorasi")}
              <label>Gambar sampul
                {form.foto_url ? <img src={form.foto_url} alt="" /> : <span className="ab-kosong">Belum ada gambar</span>}
                <input type="file" accept="image/*" onChange={(e) => unggah(e.target.files[0])} />
              </label>
              <div className="ab-hitung">
                <div>JUMLAH KATA<b>{kata}</b></div>
                <div>WAKTU BACA<b>±{menit} mnt</b></div>
              </div>
            </section>
            <section>
              <h3>SEO artikel</h3>
              <p>Kosongkan untuk memakai judul dan ringkasan.</p>
              {isian("Meta title", "meta_judul", 60, "Judul di hasil pencarian")}
              {isian("Meta description", "meta_deskripsi", 160, "Deskripsi di hasil pencarian", 3)}
            </section>
          </div>
        </div>
      ) : (
        <div className="ab-daftar">
          {data.length === 0 && <p>Belum ada artikel.</p>}
          {data.map((a) => (
            <article key={a.id}>
              {a.foto_url ? <img src={a.foto_url} alt="" /> : <span className="ab-kosong">✦</span>}
              <i className={a.terbit ? "ab-tag terbit" : "ab-tag"}>{a.terbit ? "Terbit" : "Draft"}</i>
              <h4>{a.judul}</h4>
              <p>{a.ringkasan || (a.isi || "").slice(0, 100)}</p>
              <div className="ab-aksi">
                <button className="garis" onClick={() => bukaEditor(a)}>Ubah</button>
                <button className="hapus" onClick={() => hapus(a)}>Hapus</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

const css = `
.ab { max-width: 1140px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px; font-size: 14px; color: #5c4a52; }
.ab *, .ab *::before { box-sizing: border-box; }
.ab h1 { margin: 4px 0; font-size: 32px; }
.ab h3 { margin: 0; font-size: 20px; }
.ab h4 { margin: 0; font-size: 17px; color: #33182a; }
.ab p { margin: 0; line-height: 1.6; }
.ab i { font-style: normal; }
.ab header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; }
.ab-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.ab-pesan { padding: 12px 16px; border-radius: 8px; background: #f1dfe7; color: #7d3b58; }
.ab-editor { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 2fr); gap: 24px; align-items: start; }
.ab-kolom { display: flex; flex-direction: column; gap: 24px; }
.ab section, .ab article { display: flex; flex-direction: column; gap: 16px; background: #fff; border: 1px solid #eadfd8; border-radius: 16px; padding: 24px; box-shadow: 0 1px 4px rgba(51, 24, 42, 0.06); }
.ab label { display: flex; flex-direction: column; gap: 6px; margin: 0; font-size: 13px; font-weight: 600; color: #33182a; }
.ab small { font-weight: 400; font-size: 11px; color: #8a737d; }
.ab label small { align-self: flex-end; }
.ab input, .ab textarea, .ab select { width: 100%; min-width: 0; margin: 0; padding: 12px; font: inherit; font-weight: 400; border: 1px solid #e6d9d0; border-radius: 10px; background: #fff; color: #33182a; resize: vertical; }
.ab-slug { display: flex; align-items: center; gap: 8px; }
.ab-slug b { font-weight: 400; color: #8a737d; }
.ab label img { width: 100%; border-radius: 10px; }
.ab-hitung { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 10px; letter-spacing: 1px; }
.ab-hitung div { padding: 12px; border-radius: 10px; background: #f8f2ea; }
.ab-hitung b { display: block; margin-top: 6px; font-size: 16px; color: #33182a; }
.ab-daftar { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 16px; }
.ab article { align-items: flex-start; gap: 10px; }
.ab article > img, .ab-kosong { width: 100%; height: 150px; object-fit: cover; border-radius: 10px; }
.ab-kosong { display: flex; align-items: center; justify-content: center; background: #f8f2ea; border: 1px dashed #d9c9c4; font-weight: 400; color: #8a737d; }
.ab article p { flex: 1; font-size: 13px; }
.ab-tag { padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; background: #f1dfe7; color: #7d3b58; }
.ab-tag.terbit { background: #e0eee5; color: #2f6b4a; }
.ab-aksi { display: flex; flex-wrap: wrap; gap: 8px; }
.ad .ad-isi .ab button { margin: 0; padding: 10px 18px; border: 1px solid #7d3b58; border-radius: 8px; background: #7d3b58; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; }
.ad .ad-isi .ab button.garis { background: #fff; color: #7d3b58; border-color: #e6d9d0; }
.ad .ad-isi .ab button.hapus { background: transparent; color: #a4432f; border-color: transparent; }
@media (max-width: 1000px) {
  .ab-editor { grid-template-columns: 1fr; }
}
`;