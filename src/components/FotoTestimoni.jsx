import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function FotoTestimoni({ tabel, judul }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    supabase.from(tabel).select("*").order("urutan", { ascending: true })
      .then(({ data: d }) => setData((d ?? []).filter((x) => x.foto_url)));
  }, [tabel]);

  if (data.length === 0) return null;

  return (
    <section style={{ padding: "56px max(20px, calc((100% - 1000px) / 2))" }}>
      {judul && <h2>{judul}</h2>}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20 }}>
        {data.map((x) => (
          <a key={x.id} href={x.foto_url} target="_blank" rel="noreferrer"
            style={{ flex: judul ? "0 1 310px" : "0 1 100%", padding: 0, background: "none" }}>
            <img src={x.foto_url} alt={x.keterangan || "Testimoni"} loading="lazy"
              style={{ display: "block", width: "100%", borderRadius: 16, boxShadow: "0 8px 24px rgba(51, 24, 42, 0.12)" }} />
          </a>
        ))}
      </div>
    </section>
  );
}