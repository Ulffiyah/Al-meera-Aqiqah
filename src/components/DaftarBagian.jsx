import { useState } from "react";

const KOSONG = { judul: "", isi: "", foto: "" };

export default function DaftarBagian({ judul, daftar, onChange, upload, sibuk }) {
  const [edit, setEdit] = useState(null);
  const [baru, setBaru] = useState(KOSONG);

  const isian = (nilai, set) => (
    <>
      <label>Judul
        <input value={nilai.judul} onChange={(e) => set((v) => ({ ...v, judul: e.target.value }))} />
      </label>
      <label>Teks
        <textarea rows="6" value={nilai.isi} onChange={(e) => set((v) => ({ ...v, isi: e.target.value }))} />
      </label>
      <label>Foto (boleh kosong)
        {nilai.foto && <img src={nilai.foto} alt="" />}
        <input type="file" accept="image/*" disabled={sibuk}
          onChange={(e) => upload(e, (url) => set((v) => ({ ...v, foto: url })))} />
      </label>
    </>
  );

  const selesai = () => {
    onChange(daftar.map((b) => (b.id === edit.id ? edit : b)));
    setEdit(null);
  };

  const tambah = () => {
    if (!baru.judul.trim()) return window.alert("Isi judulnya dulu.");
    onChange([...daftar, { ...baru, id: Date.now() }]);
    setBaru(KOSONG);
  };

  return (
    <>
      <section>
        <h2>{judul}</h2>
        {daftar.length === 0 && <small>Belum ada.</small>}
        {daftar.map((b) =>
          edit && edit.id === b.id ? (
            <div className="hl-bagian" key={b.id}>
              {isian(edit, setEdit)}
              <div className="hl-aksi">
                <button type="button" disabled={sibuk} onClick={selesai}>Selesai</button>
                <button type="button" className="garis" onClick={() => setEdit(null)}>Batal</button>
              </div>
            </div>
          ) : (
            <div className="hl-aksi" key={b.id} style={{ width: "100%", padding: "10px 0", borderBottom: "1px solid #efe4da" }}>
              {b.foto && <img src={b.foto} alt="" style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }} />}
              <b style={{ flex: 1 }}>{b.judul}</b>
              <button type="button" className="garis" onClick={() => setEdit({ ...b })}>Ubah</button>
              <button type="button" className="garis"
                onClick={() => window.confirm("Hapus " + b.judul + "?") && onChange(daftar.filter((x) => x.id !== b.id))}>Hapus</button>
            </div>
          )
        )}
      </section>

      <section>
        <h2>Tambah baru</h2>
        {isian(baru, setBaru)}
        <button type="button" disabled={sibuk} onClick={tambah}>+ Tambahkan ke daftar</button>
      </section>
    </>
  );
}