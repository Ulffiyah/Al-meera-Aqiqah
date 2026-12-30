import { useState } from "react";
import { supabase } from "../../lib/supabase";

const KOSONG = { nama: "", email: "", password: "", role: "penulis" };

export default function TambahPengguna() {
  const [f, setF] = useState(KOSONG);
  const [pesan, setPesan] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const ubah = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const gaya = { display: "block", width: "100%", boxSizing: "border-box", marginTop: 6, padding: 11, border: "1px solid #e6d9d0", borderRadius: 10, font: "inherit" };

  const simpan = async (e) => {
    e.preventDefault();
    setSibuk(true);
    setPesan("");
    const { data, error } = await supabase.functions.invoke("tambah-pengguna", { body: f });
    setSibuk(false);
    if (error || data?.error) return setPesan("Gagal: " + (data?.error || error.message));
    window.alert("Pengguna " + f.nama + " berhasil ditambahkan.");
    window.location.reload();
  };

  return (
    <form onSubmit={simpan} style={{ background: "#fff", border: "1px solid #eadfd8", borderRadius: 18, padding: 24, marginBottom: 24, maxWidth: 700 }}>
      <h3 style={{ marginTop: 0 }}>Tambah pengguna</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginBottom: 16 }}>
        <label>Nama<input style={gaya} name="nama" value={f.nama} onChange={ubah} required /></label>
        <label>Email<input style={gaya} name="email" type="email" value={f.email} onChange={ubah} required /></label>
        <label>Password (min. 8)<input style={gaya} name="password" type="password" minLength={8} autoComplete="new-password" value={f.password} onChange={ubah} required /></label>
        <label>Role
          <select style={gaya} name="role" value={f.role} onChange={ubah}>
            <option value="penulis">Penulis</option>
            <option value="subscriber">Subscriber</option>
            <option value="editor">Editor</option>
            <option value="administrator">Administrator</option>
          </select>
        </label>
      </div>
      <button type="submit" disabled={sibuk}>{sibuk ? "Menyimpan..." : "+ Tambah pengguna"}</button>
      {pesan && <p style={{ color: "#a4432f" }}>{pesan}</p>}
    </form>
  );
}