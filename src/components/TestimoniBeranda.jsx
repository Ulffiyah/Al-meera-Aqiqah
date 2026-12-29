import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function TestimoniBeranda() {
  const [data, setData] = useState([]);

  useEffect(() => {
    supabase.from("testimoni").select("*").order("dibuat", { ascending: false }).limit(3)
      .then(({ data: d }) => setData(d ?? []));
  }, []);

  if (data.length === 0) return null;

  return (
    <section className="bd-sec putih tbk">
      <style>{css}</style>
      <span className="bd-label">CERITA KELUARGA</span>
      <h2>Testimoni pelanggan</h2>
      <div className="bd-tiga">
        {data.map((t) => (
          <article className="bd-kartu" key={t.id}>
            <p>&ldquo;{t.isi}&rdquo;</p>
            <h3>{t.nama}</h3>
          </article>
        ))}
      </div>
      <p style={{ marginTop: 24 }}><Link className="bd-tautan" to="/testimoni">Lihat testimoni lain &rarr;</Link></p>
    </section>
  );
}

const css = `
.bd .tbk .bd-kartu { display: flex; flex-direction: column; min-height: 200px; padding: 28px; }
.bd .tbk .bd-kartu p { flex: 1; font-size: 15px; line-height: 1.7; }
.bd .tbk .bd-kartu h3 { font-size: 22px; }
`;