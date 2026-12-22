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
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);

  const muat = async () => {
    const { data, error } = await supabase.from(tabel).select("*").order(urut, { ascending: urut === "urutan" });
    if (error) setPesan("Gagal memuat: " + error.message);
    else setData(data);
  };
  useEffect(() => { muat(); }, []);

  const ubah = (nama, nilai) => setForm((f) => ({ ...f, [nama]: nilai }));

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
    setForm(kosong);
    setEditId(null);
    setPesan("Tersimpan.");
    muat();
  };

  const mulaiEdit = (item) => {
    setEditId(item.id);
    setForm(Object.fromEntries(fields.map((f) => [f.name, item[f.name] ?? awalNilai(f)])));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hapus = async (item) => {
    if (!window.confirm(`Hapus "${item[judulField]}"?`)) return;
    const { error } = await supabase.from(tabel).delete().eq("id", item.id);
    if (error) setPesan("Gagal menghapus: " + error.message);
    else muat();
  };

  return (
    <>
      <h1>{judul}</h1>

      <form className="ad-form" onSubmit={simpan}>
        <h3>{editId ? "Ubah data" : "Tambah baru"}</h3>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}
            {f.type === "textarea" ? (
              <textarea rows="4" value={form[f.name]} onChange={(e) => ubah(f.name, e.target.value)} />
            ) : f.type === "foto" ? (
              <>
                {form[f.name] && <img className="ad-pratinjau" src={form[f.name]} alt="" />}
                <input type="file" accept="image/*" onChange={(e) => unggah(f.name, e.target.files[0])} />
              </>
            ) : f.type === "ikon" ? (
              <div className="ad-ikon-pilih">
                <span className="ad-ikon-prev">{ikonEl(form[f.name])}</span>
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
        <div className="ad-baris">
          <button type="submit" disabled={proses}>{proses ? "Memproses..." : editId ? "Simpan Perubahan" : "Tambah"}</button>
          {editId && <button type="button" className="ad-batal" onClick={() => { setEditId(null); setForm(kosong); }}>Batal</button>}
        </div>
        {pesan && <p className="ad-pesan">{pesan}</p>}
      </form>

      <div className="ad-daftar">
        {data.length === 0 && <p>Belum ada data.</p>}
        {data.map((item) => (
          <article className="ad-item" key={item.id}>
            {item.foto_url ? (
              <img src={item.foto_url} alt="" />
            ) : item.ikon ? (
              <div className="ad-nofoto ad-ikon-prev">{ikonEl(item.ikon)}</div>
            ) : (
              <div className="ad-nofoto">Tanpa foto</div>
            )}
            <div>
              <h4>{item[judulField]}</h4>
              <p>{item.deskripsi || item.isi || ""}</p>
              <div className="ad-baris">
                <button onClick={() => mulaiEdit(item)}>Ubah</button>
                <button className="ad-bahaya" onClick={() => hapus(item)}>Hapus</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}