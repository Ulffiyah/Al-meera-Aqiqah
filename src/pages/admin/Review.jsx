import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Review() {
  const [data, setData] = useState(null);
  const [catatan, setCatatan] = useState({});
  const [pesan, setPesan] = useState("");

  const muat = async () => {
    const { data: d, error } = await supabase.rpc("artikel_untuk_review");
    if (error) setPesan("Gagal memuat: " + error.message);
    setData(d ?? []);
  };
  useEffect(() => { muat(); }, []);

  const kirim = async (a, setuju) => {
    const teks = (catatan[a.id] || "").trim();
    if (!setuju && !teks) return setPesan("Tulis catatan dulu supaya penulis tahu yang perlu diperbaiki.");
    if (setuju && !window.confirm(`Setujui dan terbitkan "${a.judul}"?`)) return;
    const { error } = await supabase.rpc("review_artikel", { p_id: String(a.id), p_setuju: setuju, p_catatan: teks });
    if (error) return setPesan("Gagal: " + error.message);
    setPesan(setuju ? "Artikel disetujui dan terbit." : "Catatan terkirim.");
    setCatatan({ ...catatan, [a.id]: "" });
    muat();
  };

  return (
    <div className="rv">
      <style>{css}</style>
      <header>
        <div>
          <h1>Review Artikel</h1>
          <p>Baca draft dari penulis, lalu setujui atau minta revisi.</p>
        </div>
        <b>{data ? data.length : 0} draft</b>
      </header>

      {pesan && <p className="rv-pesan">{pesan}</p>}
      {!data && <p>Memuat...</p>}
      {data && data.length === 0 && <p className="rv-kosong">Tidak ada draft yang perlu direview.</p>}

      {(data || []).map((a) => (
        <article key={a.id}>
          <i className={a.status_review === "revisi" ? "revisi" : ""}>
            {a.status_review === "revisi" ? "Pernah diminta revisi" : "Menunggu review"}
          </i>
          <h2>{a.judul}</h2>
          {a.ringkasan && <p className="rv-ringkas">{a.ringkasan}</p>}
          {a.foto_url && <img src={a.foto_url} alt={a.judul} />}
          <details>
            <summary>Baca isi artikel</summary>
            <p>{a.isi}</p>
          </details>
          {a.catatan_review && (
            <div className="rv-lama"><b>Catatan sebelumnya</b>{a.catatan_review}</div>
          )}
          <label>Catatan untuk penulis
            <textarea rows="3" placeholder="Wajib diisi kalau minta revisi"
              value={catatan[a.id] || ""} onChange={(e) => setCatatan({ ...catatan, [a.id]: e.target.value })} />
          </label>
          <div className="rv-aksi">
            <button onClick={() => kirim(a, true)}>Setujui &amp; terbitkan</button>
            <button className="garis" onClick={() => kirim(a, false)}>Minta revisi</button>
          </div>
        </article>
      ))}
    </div>
  );
}

const css = `
.rv { max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; color: #5c4a52; font-size: 14px; }
.rv * { box-sizing: border-box; }
.rv h1 { margin: 0 0 6px; font-size: 32px; }
.rv h2 { margin: 0; font-size: 24px; }
.rv p { margin: 0; line-height: 1.7; }
.rv header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding: 28px; border: 1px solid #eadfd8; border-radius: 18px; background: linear-gradient(120deg, #fffdfa, #f8ebef); }
.rv header b { padding: 8px 16px; border-radius: 20px; background: #7d3b58; color: #fff; }
.rv-pesan, .rv-kosong { padding: 14px 18px; border-radius: 10px; background: #f1dfe7; color: #7d3b58; }
.rv article { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: 28px; background: #fff; border: 1px solid #eadfd8; border-radius: 18px; box-shadow: 0 4px 16px rgba(51, 24, 42, 0.06); }
.rv article i { padding: 4px 12px; border-radius: 20px; font-style: normal; font-size: 12px; font-weight: 600; background: #e0eee5; color: #2f6b4a; }
.rv article i.revisi { background: #f8ead6; color: #8a5a1f; }
.rv article img { width: 100%; max-height: 260px; object-fit: cover; border-radius: 12px; }
.rv details { width: 100%; padding: 14px 16px; border-radius: 12px; background: #faf6f0; }
.rv summary { cursor: pointer; font-weight: 600; color: #7d3b58; }
.rv details p { margin-top: 12px; white-space: pre-wrap; }
.rv-lama { width: 100%; padding: 14px 16px; border-left: 4px solid #c98a2e; border-radius: 8px; background: #fbf3e6; }
.rv-lama b { display: block; margin-bottom: 4px; color: #8a5a1f; }
.rv label { display: flex; flex-direction: column; gap: 8px; width: 100%; font-weight: 600; color: #33182a; }
.rv textarea { width: 100%; padding: 12px 14px; font: inherit; font-weight: 400; border: 1px solid #e6d9d0; border-radius: 10px; background: #fffcf8; resize: vertical; }
.rv-aksi { display: flex; flex-wrap: wrap; gap: 10px; }
.ad .ad-isi .rv button { margin: 0; padding: 12px 22px; border: 1px solid #7d3b58; border-radius: 10px; background: #7d3b58; color: #fff; font-weight: 600; cursor: pointer; }
.ad .ad-isi .rv button.garis { background: #fff; color: #7d3b58; }
`;