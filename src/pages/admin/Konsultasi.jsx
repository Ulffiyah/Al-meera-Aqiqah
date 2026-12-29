import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Konsultasi() {
  const [data, setData] = useState([]);
  const [pesan, setPesan] = useState("");

  const muat = async () => {
    const { data: d, error } = await supabase.from("konsultasi").select("*").order("dibuat", { ascending: false });
    if (error) setPesan("Gagal memuat: " + error.message);
    else setData(d);
  };
  useEffect(() => { muat(); }, []);

  const hapus = async (x) => {
    if (!window.confirm("Hapus permintaan dari " + x.nama + "?")) return;
    const { error } = await supabase.from("konsultasi").delete().eq("id", x.id);
    if (error) setPesan("Gagal menghapus: " + error.message);
    else muat();
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h1>Konsultasi</h1>
      {pesan && <p>{pesan}</p>}
      {data.length === 0 && <p>Belum ada permintaan.</p>}
      {data.map((x) => (
        <article key={x.id} style={{ background: "#fff", border: "1px solid #eadfd8", borderRadius: 16, padding: 24, marginBottom: 16 }}>
          <h3>{x.nama}</h3>
          <small>{new Date(x.dibuat).toLocaleString("id-ID")} - {x.nomor}</small>
          <p style={{ whiteSpace: "pre-line" }}>{x.rencana}</p>
          <a href={"https://wa.me/" + x.nomor.replace(/\D/g, "").replace(/^0/, "62")} target="_blank" rel="noreferrer">Hubungi via WhatsApp</a>{" "}
          <button onClick={() => hapus(x)}>Hapus</button>
        </article>
      ))}
    </div>
  );
}