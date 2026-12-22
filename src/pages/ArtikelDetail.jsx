import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function ArtikelDetail() {
  const { slug } = useParams();
  const [a, setA] = useState(undefined);

  useEffect(() => {
    supabase.from("artikel").select("*").eq("slug", slug).eq("terbit", true).maybeSingle()
      .then(({ data }) => {
        setA(data ?? null);
        if (data) document.title = `${data.judul} | Aqiqah Almeera`;
      });
  }, [slug]);

  if (a === undefined) return <main className="ar-detail"><p>Memuat...</p></main>;
  if (a === null)
    return (
      <main className="ar-detail">
        <h1>Artikel tidak ditemukan</h1>
        <Link to="/blog">← Kembali ke Blog</Link>
      </main>
    );

  return (
    <main className="ar-detail">
      <Link to="/blog">← Kembali ke Blog</Link>
      <h1>{a.judul}</h1>
      <small>{new Date(a.dibuat).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</small>
      {a.foto_url && <img src={a.foto_url} alt={a.judul} />}
      <div className="ar-isi">{a.isi}</div>
    </main>
  );
}