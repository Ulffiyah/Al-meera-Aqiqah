import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { IKON, ikonEl } from "../../lib/ikon";

// fields: [{ name, label, type: "text" | "textarea" | "number" | "foto" | "ikon" }]
export default function KelolaDaftar({ judul, tabel, fields, urut, judulField }) {
  const awalNilai = (f) => (f.type === "number" ? 0 : f.type === "ikon" ? "centang" : "");
  const kosong = Object.fromEntries(fields.map((f) => [f.name, awalNilai(f)]));
  const [data, setData] = useState([]);
  const [form, setForm] = useState(kosong);
  const [editId, setEditId] = useState(null);
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);

  const muat = async () => {
    const { data, error } = await supabase.from(tabel).select("*").order(urut, { ascending: urut === "urutan" });
    if (error) setPesan("Gagal memuat: " + error.message);
    else setData(data);
  };
  useEffect(() => { muat(); }, []);

  const ubah = (nama, nilai) => setForm((f) => ({ ...f, [nama]: nilai }));

  const tutup = () => {
    setBuka(false);
    setEditId(null);
    setForm(kosong);
  };

  const tambah = () => {
    tutup();
    setPesan("");
    setBuka(true);
  };

  const unggah = async (nama, file) => {
    if (!file) return;
    setProses(true);
    const aman = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${tabel}/${Date.now()}-${aman}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) setPesan("Gagal unggah foto: " + error.message);
    else ubah(nama, supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
    setProses(false);
  };

  const simpan = async (e) => {
    e.preventDefault();
    setProses(true);
    setPesan("");
    const q = editId
      ? supabase.from(tabel).update(form).eq("id", editId)
      : supabase.from(tabel).insert(form);
    const { error } = await q;
    setProses(false);
    if (error) return setPesan("Gagal menyimpan: " + error.message);
    tutup();
    setPesan("Tersimpan ✓");
    muat();
  };

  const mulaiEdit = (item) => {
    setEditId(item.id);
    setForm(Object.fromEntries(fields.map((f) => [f.name, item[f.name] ?? awalNilai(f)])));
    setPesan("");
    setBuka(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hapus = async (item) => {
    if (!window.confirm(`Hapus "${item[judulField]}"?`)) return;
    const { error } = await supabase.from(tabel).delete().eq("id", item.id);
    if (error) setPesan("Gagal menghapus: " + error.message);
    else muat();
  };

  return (
    <div className="kd">
      <style>{css}</style>

      <header>
        <div>
          <span className="kd-label">KONTEN SITUS</span>
          <h1>{judul}</h1>
          <p>{data.length} data tersimpan</p>
        </div>
        {!buka && <button onClick={tambah}>+ Tambah {judul.toLowerCase()}</button>}
      </header>

      {pesan && <p className="kd-pesan">{pesan}</p>}

      {buka && (
        <form onSubmit={simpan}>
          <h3>{editId ? "Ubah data" : "Tambah baru"}</h3>
          <div className="kd-grid">
            {fields.map((f) => (
              <label key={f.name} className={f.type === "textarea" || f.type === "foto" ? "lebar" : ""}>
                {f.label}
                {f.type === "textarea" ? (
                  <textarea rows="4" value={form[f.name]} onChange={(e) => ubah(f.name, e.target.value)} />
                ) : f.type === "foto" ? (
                  <>
                    {form[f.name] && <img src={form[f.name]} alt="" />}
                    <input type="file" accept="image/*" onChange={(e) => unggah(f.name, e.target.files[0])} />
                  </>
                ) : f.type === "ikon" ? (
                  <div className="kd-pilih">
                    <span className="kd-ikon">{ikonEl(form[f.name])}</span>
                    <select value={form[f.name]} onChange={(e) => ubah(f.name, e.target.value)}>
                      {Object.entries(IKON).map(([k, v]) => (
                        <option key={k} value={k}>{v.label}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <input
                    type={f.type === "number" ? "number" : "text"}
                    value={form[f.name]}
                    onChange={(e) => ubah(f.name, f.type === "number" ? Number(e.target.value) : e.target.value)}
                    required={f.name === judulField}
                  />
                )}
              </label>
            ))}
          </div>
          <div className="kd-aksi">
            <button type="submit" disabled={proses}>{proses ? "Memproses..." : editId ? "Simpan perubahan" : "Tambah"}</button>
            <button type="button" className="garis" onClick={tutup}>Batal</button>
          </div>
        </form>
      )}

      {data.length === 0 && <p>Belum ada data.</p>}

      <div className="kd-daftar">
        {data.map((item) => (
          <article key={item.id}>
            {item.foto_url ? (
              <img className="kd-foto" src={item.foto_url} alt="" />
            ) : (
              <span className="kd-ikon">{item.ikon ? ikonEl(item.ikon) : "✦"}</span>
            )}
            {item.urutan != null && <span className="kd-label">URUTAN {item.urutan}</span>}
            <h4>{item[judulField]}</h4>
            <p>{item.deskripsi || item.isi || ""}</p>
            <div className="kd-aksi">
              <button className="garis" onClick={() => mulaiEdit(item)}>Ubah</button>
              <button className="hapus" onClick={() => hapus(item)}>Hapus</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const css = `
.kd { max-width: 1140px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px; font-size: 14px; color: #5c4a52; }
.kd *, .kd *::before { box-sizing: border-box; }
.kd h1 { margin: 4px 0; font-size: 32px; }
.kd h3 { margin: 0 0 16px; font-size: 21px; }
.kd h4 { margin: 0; font-size: 17px; color: #33182a; }
.kd p { margin: 0; line-height: 1.6; }
.kd header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding: 24px; border: 1px solid #eadfd8; border-radius: 16px; background: linear-gradient(120deg, #fffdfa, #f8ebef); }
.kd-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #8e3a59; }
.kd-pesan { padding: 12px 16px; border-radius: 8px; background: #f1dfe7; color: #7d3b58; }
.kd form, .kd article { background: #fff; border: 1px solid #eadfd8; border-radius: 16px; padding: 24px; box-shadow: 0 1px 4px rgba(51, 24, 42, 0.06); }
.kd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.kd label { display: flex; flex-direction: column; gap: 6px; margin: 0; font-size: 12px; font-weight: 600; color: #33182a; }
.kd label.lebar { grid-column: 1 / -1; }
.kd label img { width: 160px; border-radius: 8px; }
.kd input, .kd textarea, .kd select { width: 100%; min-width: 0; margin: 0; padding: 11px 12px; font: inherit; font-weight: 400; border: 1px solid #e6d9d0; border-radius: 8px; background: #fffcf8; color: #33182a; }
.kd-pilih { display: flex; align-items: center; gap: 10px; }
.kd-ikon { display: flex; flex-shrink: 0; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 12px; background: #f1dfe7; color: #7d3b58; font-size: 22px; }
.kd-ikon svg { width: 24px; height: 24px; }
.kd-daftar { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
.kd article { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.kd article p { flex: 1; font-size: 13px; }
.kd-foto { width: 100%; height: 150px; object-fit: cover; border-radius: 10px; }
.kd-aksi { display: flex; gap: 8px; margin-top: 8px; }
.ad .ad-isi .kd button { margin: 0; padding: 10px 18px; border: 1px solid #7d3b58; border-radius: 8px; background: #7d3b58; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; }
.ad .ad-isi .kd button.garis { background: #fff; color: #7d3b58; border-color: #e6d9d0; }
.ad .ad-isi .kd button.hapus { background: transparent; color: #a4432f; border-color: transparent; }
@media (max-width: 700px) {
  .kd-grid { grid-template-columns: 1fr; }
}
`;