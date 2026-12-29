import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

const kotak = { background: "#fff", border: "1px solid #eadfd8", borderRadius: 16, padding: 24, marginBottom: 16 };

export default function Review() {
  const [data, setData] = useState([]);
  const [catatan, setCatatan] = useState({});
  const [pesan, setPesan] = useState("");

  const muat = async () => {
    const { data, error } = await supabase.rpc("artikel_untuk_review");
    if (error) setPesan("Gagal memuat: " + error.message);
    else setData(data);
  };
  useEffect(() => { muat(); }, []);

  const kirim = async (a, setuju) => {
    const teks = (catatan[a.id] || "").trim();
    if (!setuju && !teks) return setPesan("Tulis catatan dulu supaya penulis tahu yang perlu diperbaiki.");
    if (setuju && !window.confirm(`Setujui dan terbitkan "${a.judul}"?`)) return;
    const { error } = await supabase.rpc("review_artikel", { p_id: String(a.id), p_setuju: setuju, p_catatan: teks });
    if (error) return setPesan("Gagal: " + error.message);
    setPesan(setuju ? "Artikel disetujui dan terbit ✓" : "Catatan terkirim ✓");
    muat();
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h1>Review Artikel</h1>
      {pesan && <p>{pesan}</p>}
      {data.length === 0 && <p>Tidak ada draft yang perlu direview.</p>}
      {data.map((a) => (
        <article key={a.id} style={kotak}>
          <h3>{a.judul}</h3>
          <p>{a.ringkasan}</p>
          <details>
            <summary>Baca isi artikel</summary>
            <p style={{ whiteSpace: "pre-wrap" }}>{a.isi}</p>
          </details>
          {a.catatan_review && <p><b>Catatan sebelumnya:</b> {a.catatan_review}</p>}
          <textarea rows="3" placeholder="Catatan untuk penulis" style={{ width: "100%", margin: "12px 0", padding: 10, boxSizing: "border-box" }}
            value={catatan[a.id] || ""} onChange={(e) => setCatatan({ ...catatan, [a.id]: e.target.value })} />
          <button onClick={() => kirim(a, true)}>Setujui & terbitkan</button>{" "}
          <button onClick={() => kirim(a, false)}>Minta revisi</button>
        </article>
      ))}
    </div>
  );
}