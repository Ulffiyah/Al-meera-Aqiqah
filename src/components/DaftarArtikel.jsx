import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

const tgl = (t) =>
  new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

const menitBaca = (teks) => Math.max(1, Math.ceil((teks || "").split(/\s+/).length / 200));

function Kartu({ a, utama }) {
  return (
    <Link className={utama ? "ar-kartu ar-utama" : "ar-kartu"} to={`/blog/${a.slug}`}>
      <div className="ar-foto">
        {a.foto_url ? <img src={a.foto_url} alt={a.judul} loading="lazy" /> : <span>Almeera</span>}
      </div>
      <div className="ar-teks">
        <div className="ar-meta">
          <span>{tgl(a.dibuat)}</span>
          <i>•</i>
          <span>{menitBaca(a.isi)} menit baca</span>
        </div>
        <h3>{a.judul}</h3>
        <p>{a.ringkasan}</p>
        <b className="ar-baca">Baca selengkapnya →</b>
      </div>
    </Link>
  );
}

export default function DaftarArtikel() {
  const [data, setData] = useState(null);

  useEffect(() => {
    supabase
      .from("artikel")
      .select("id,judul,slug,ringkasan,isi,foto_url,dibuat")
      .eq("terbit", true)
      .order("dibuat", { ascending: false })
      .then(({ data }) => setData(data ?? []));
  }, []);

  if (data === null) return <p className="ar-info">Memuat artikel...</p>;
  if (data.length === 0) return <p className="ar-info">Belum ada artikel.</p>;

  const [utama, ...lain] = data;
  return (
    <>
      <Kartu a={utama} utama />
      {lain.length > 0 && (
        <div className="ar-grid">
          {lain.map((a) => <Kartu key={a.id} a={a} />)}
        </div>
      )}
    </>
  );
}