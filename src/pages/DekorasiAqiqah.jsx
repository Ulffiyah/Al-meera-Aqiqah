import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";
import { TEMA_AWAL } from "../lib/temaAwal";

export default function DekorasiAqiqah() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const tema = c.temaDaftar || TEMA_AWAL;
  const wa = (teks) => "https://wa.me/" + c.noWA + "?text=" + encodeURIComponent(teks);

  return (
    <main className="dk">
      <style>{css}</style>

      <section className="dk-sec dk-tengah">
        <h1>{c.dkJudul || "Inspirasi dekorasi aqiqah"}</h1>
        <p>{c.dkIsi || "Tema untuk menyambut si kecil dan berfoto bersama keluarga."}</p>
        <div className="dk-daftar">
          {tema.map((t) => {
            const [warna, ...ket] = (t.isi || "").split("\n");
            return (
              <article key={t.id}>
                {t.foto && <img src={t.foto} alt={t.judul} />}
                <div>
                  <small>{warna}</small>
                  <h2>{t.judul}</h2>
                  <p>{ket.join(" ")}</p>
                  <a href={wa("Halo Almeera, saya tertarik dengan dekorasi " + t.judul)} target="_blank" rel="noreferrer">Tanya tema ini &rarr;</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {(c.dkDetailFoto || c.dkDetailIsi) && (
        <section className="dk-sec dk-dua">
          {c.dkDetailFoto && <img src={c.dkDetailFoto} alt="Detail dekorasi" />}
          <div>
            <h2>{c.dkDetailJudul || "Lembut, hangat, dan mudah dipadukan"}</h2>
            <p>{c.dkDetailIsi}</p>
          </div>
        </section>
      )}

      <section className="dk-sec dk-tengah dk-ajakan">
        <h2>Sudah punya referensi dekorasi?</h2>
        <p>Bagikan foto ruangan dan warna yang Anda inginkan.</p>
        <a href={wa("Halo Almeera, saya mau konsultasi dekorasi")} target="_blank" rel="noreferrer">Konsultasi dekorasi &rarr;</a>
      </section>
    </main>
  );
}

const css = `
.dk { background: #faf6f0; color: #5c4a52; font-family: Inter, sans-serif; }
.dk * { box-sizing: border-box; }
.dk h1, .dk h2 { font-family: "Playfair Display", serif; font-weight: 500; color: #33182a; margin: 0 0 12px; }
.dk h1 { font-size: 40px; }
.dk h2 { font-size: 24px; }
.dk p { line-height: 1.7; margin: 0; }
.dk-sec { padding: 64px max(20px, calc((100% - 1040px) / 2)); }
.dk-tengah { text-align: center; }
.dk-daftar { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; margin-top: 36px; text-align: left; }
.dk article { flex: 0 1 320px; overflow: hidden; background: #fff; border: 1px solid #eadfd8; border-radius: 18px; }
.dk article img { display: block; width: 100%; height: 230px; object-fit: cover; }
.dk article div { padding: 22px; }
.dk small { display: block; margin-bottom: 8px; color: #8e3a59; font-weight: 600; }
.dk a { display: inline-block; margin-top: 16px; color: #8e3a59; font-weight: 600; text-decoration: none; }
.dk-dua { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; align-items: center; background: #fffdfa; }
.dk-dua img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 80px 16px 16px 16px; }
.dk-ajakan { background: #33182a; color: #e9dce2; }
.dk .dk-ajakan h2 { color: #fff; }
.dk .dk-ajakan a { margin-top: 24px; padding: 12px 20px; border-radius: 8px; background: #fff; color: #33182a; }
`;