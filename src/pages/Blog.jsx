import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Blog() {
  const [data, setData] = useState(null);

  useEffect(() => {
    supabase.from("artikel").select("*").eq("terbit", true).order("dibuat", { ascending: false })
      .then(({ data: d }) => setData(d ?? []));
  }, []);

  return (
    <main className="bg">
      <style>{css}</style>
      <section>
        <h1>Panduan menyiapkan aqiqah</h1>
        <p>Tips memilih menu, menata ruang, dan menyiapkan hari aqiqah.</p>
        {!data && <p>Memuat artikel...</p>}
        {data && data.length === 0 && <p>Belum ada artikel.</p>}
        <div className="bg-daftar">
          {(data || []).map((a) => (
            <Link to={"/blog/" + a.slug} key={a.id}>
              {a.foto_url && <img src={a.foto_url} alt={a.judul} />}
              <div>
                <small>{a.kategori || "Artikel"}</small>
                <h2>{a.judul}</h2>
                <p>{a.ringkasan || (a.isi || "").slice(0, 120)}</p>
                <b>Baca artikel &rarr;</b>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

const css = `
.bg { background: #faf6f0; color: #5c4a52; font-family: Inter, sans-serif; }
.bg * { box-sizing: border-box; }
.bg section { padding: 64px max(20px, calc((100% - 1040px) / 2)); text-align: center; }
.bg h1, .bg h2 { font-family: "Playfair Display", serif; font-weight: 500; color: #33182a; margin: 0 0 12px; }
.bg h1 { font-size: 40px; }
.bg h2 { font-size: 21px; }
.bg p { line-height: 1.7; margin: 0; }
.bg-daftar { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; margin-top: 36px; text-align: left; }
.bg-daftar a { flex: 0 1 320px; overflow: hidden; background: #fff; border: 1px solid #eadfd8; border-radius: 18px; color: inherit; text-decoration: none; }
.bg-daftar img { display: block; width: 100%; height: 180px; object-fit: cover; }
.bg-daftar div { padding: 22px; }
.bg-daftar small { display: block; margin-bottom: 8px; color: #8e3a59; font-weight: 600; }
.bg-daftar p { font-size: 14px; margin-bottom: 14px; }
.bg-daftar b { font-size: 13px; color: #8e3a59; }
`;