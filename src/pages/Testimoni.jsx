import FotoTestimoni from "../components/FotoTestimoni";
import { useEffect, useState } from "react";
import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";
import { supabase } from "../lib/supabase";

export default function Testimoni() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const [data, setData] = useState([]);

  useEffect(() => {
    supabase.from("testimoni").select("*").order("dibuat", { ascending: false })
      .then(({ data: d }) => setData(d ?? []));
  }, []);

  return (
    <main className="ts">
      <style>{css}</style>

      <FotoTestimoni tabel="banner_testimoni" />

      <section className="ts-sec ts-gelap ts-tengah">
        <h1>{c.tsJudul || "Pengalaman keluarga"}</h1>
        <blockquote>{c.tsKutipanIsi || "Saat hari aqiqah tiba, kami bisa fokus menyambut keluarga dan menikmati waktu bersama si kecil."}</blockquote>
        <small>{c.tsKutipanNama || "CONTOH TESTIMONI - ILUSTRASI"}</small>
      </section>

      <section className="ts-sec">
        <h2>{c.tsDaftarJudul || "Testimoni pelanggan"}</h2>
        {data.length === 0 && <p>Belum ada testimoni.</p>}
        <div className="ts-grid">
          {data.map((x) => (
            <article key={x.id}>
              <p>&ldquo;{x.isi}&rdquo;</p>
              <h3>{x.nama}</h3>
            </article>
          ))}
        </div>
      </section>

      <FotoTestimoni tabel="galeri_testimoni" judul="Testimoni Lainnya" />

      <section className={"ts-sec ts-krem" + (c.tsFoto ? " ts-dua" : "")}>
        <div>
          <h2>{c.tsSituasiJudul || "Saat tamu datang bergantian"}</h2>
          <p>{c.tsSituasiIsi || "Hidangan kemasan bisa disiapkan di satu area, sementara ruang utama tetap lega untuk menyambut tamu dan menemani si kecil."}</p>
        </div>
        {c.tsFoto && <img src={c.tsFoto} alt="Keluarga menyambut tamu" />}
      </section>

      {(c.testimoniTambahan || []).map((b) => (
        <section className={"ts-sec" + (b.foto ? " ts-dua" : "")} key={b.id}>
          {b.foto && <img src={b.foto} alt={b.judul} />}
          <div>
            <h2>{b.judul}</h2>
            <p style={{ whiteSpace: "pre-line" }}>{b.isi}</p>
          </div>
        </section>
      ))}

      <section className="ts-sec ts-gelap ts-tengah">
        <h2>Punya pengalaman bersama Almeera?</h2>
        <a href={"https://wa.me/" + c.noWA} target="_blank" rel="noreferrer">Hubungi Almeera &rarr;</a>
      </section>
    </main>
  );
}

const css = `
.ts { background: #fffdfa; color: #5c4a52; font-family: Inter, sans-serif; text-align: left; }
.ts * { box-sizing: border-box; }
.ts h1, .ts h2, .ts h3, .ts blockquote { font-family: "Playfair Display", serif; color: #33182a; font-weight: 400; margin: 0 0 16px; }
.ts h1 { font-size: 42px; }
.ts h2 { font-size: 32px; }
.ts p { line-height: 1.7; margin: 0; }
.ts-sec { padding: 56px max(20px, calc((100% - 1000px) / 2)); }
.ts-krem { background: #f8f2ea; }
.ts-gelap { background: #33182a; color: #e9dce2; }
.ts .ts-gelap h1, .ts .ts-gelap h2, .ts .ts-gelap blockquote { color: #fff; }
.ts-tengah { text-align: center; }
.ts blockquote { font-style: italic; font-size: 28px; line-height: 1.5; max-width: 640px; margin: 0 auto 16px; }
.ts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 18px; }
.ts article { display: flex; flex-direction: column; gap: 16px; padding: 28px; background: #f8f2ea; border: 1px solid #efe4da; }
.ts article p { flex: 1; font-size: 15px; }
.ts article h3 { font-size: 21px; margin: 0; }
.ts-dua { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; align-items: center; }
.ts-dua img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 8px 80px 8px 8px; }
.ts a { display: inline-block; background: #fff; color: #33182a; padding: 12px 20px; border-radius: 4px; font-weight: 600; text-decoration: none; }
/* rapi */
.ts .ts-sec { padding-top: 64px; padding-bottom: 64px; }
.ts h2 { text-align: center; margin-bottom: 32px; }
.ts .ts-dua h2 { text-align: left; margin-bottom: 16px; }
.ts-grid { display: flex; flex-wrap: wrap; justify-content: center; }
.ts article { position: relative; flex: 0 1 320px; min-height: 250px; padding: 64px 28px 28px; background: #fff; border-radius: 18px; box-shadow: 0 6px 20px rgba(51, 24, 42, 0.07); transition: transform 0.2s; }
.ts article:hover { transform: translateY(-4px); }
.ts article::before { content: "\\201C"; position: absolute; top: 14px; left: 24px; font: 68px/1 Georgia, serif; color: #d9a9bb; }
.ts article h3 { padding-top: 16px; border-top: 1px solid #efe4da; font-size: 19px; }
`;