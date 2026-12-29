import { useKonten } from "../lib/useKonten";
import { BERANDA_AWAL } from "../lib/kontenAwal";
import { PAKET_AWAL } from "../lib/paketAwal";

export default function Packages() {
  const c = useKonten("beranda", BERANDA_AWAL);
  const wa = (teks) => "https://wa.me/" + c.noWA + "?text=" + encodeURIComponent(teks);
  const paket = c.paketDaftar || PAKET_AWAL;

  return (
    <main className="pk">
      <style>{css}</style>

      <section className="pk-sec pk-atas">
        <h1>{c.pkJudul || "Pilih paket aqiqah"}</h1>
        <p>{c.pkIsi || "Sesuaikan hidangan dan dekorasi dengan kebutuhan keluarga Anda."}</p>
        <div className="pk-daftar">
          {paket.map((x) => {
            const [ringkas, ...poin] = (x.isi || "").split("\n").filter((b) => b.trim());
            return (
              <article key={x.id}>
                {x.foto && <img src={x.foto} alt={x.judul} />}
                <h2>{x.judul}</h2>
                <p>{ringkas}</p>
                <ul>{poin.map((b, i) => <li key={i}><span>&#10003;</span>{b}</li>)}</ul>
                <a href={wa("Halo Almeera, saya mau tanya paket " + x.judul)} target="_blank" rel="noreferrer">Tanya paket &rarr;</a>
              </article>
            );
          })}
        </div>
      </section>

      {(c.pkFoto || c.pkSajianIsi) && (
        <section className="pk-sec pk-dua">
          {c.pkFoto && <img src={c.pkFoto} alt="Sajian aqiqah" />}
          <div>
            <h2>{c.pkSajianJudul || "Kenali pilihan hidangannya"}</h2>
            <p>{c.pkSajianIsi}</p>
          </div>
        </section>
      )}

      <section className="pk-sec pk-ajakan">
        <h2>Butuh bantuan membandingkan paket?</h2>
        <p>Sampaikan tanggal, lokasi, dan perkiraan jumlah porsi.</p>
        <a href={wa("Halo Almeera, saya mau tanya paket aqiqah")} target="_blank" rel="noreferrer">Hubungi kami &rarr;</a>
      </section>
    </main>
  );
}

const css = `
.pk { background: #faf6f0; color: #5c4a52; font-family: Inter, sans-serif; }
.pk * { box-sizing: border-box; }
.pk h1, .pk h2 { font-family: "Playfair Display", serif; font-weight: 500; color: #33182a; margin: 0 0 12px; }
.pk h1 { font-size: 42px; }
.pk h2 { font-size: 28px; }
.pk p { line-height: 1.7; margin: 0; }
.pk-sec { padding: 64px max(20px, calc((100% - 1040px) / 2)); }
.pk-atas, .pk-ajakan { text-align: center; }
.pk-daftar { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; margin-top: 36px; text-align: left; }
.pk article { display: flex; flex-direction: column; flex: 0 1 320px; padding: 28px; background: #fff; border: 1px solid #eadfd8; border-radius: 18px; box-shadow: 0 6px 20px rgba(51, 24, 42, 0.07); transition: transform 0.2s; }
.pk article:hover { transform: translateY(-4px); border-color: #8e3a59; }
.pk article img { width: 100%; height: 170px; object-fit: cover; border-radius: 12px; margin-bottom: 18px; }
.pk ul { flex: 1; list-style: none; margin: 18px 0 24px; padding: 18px 0 0; border-top: 1px solid #efe4da; }
.pk li { display: flex; gap: 10px; margin-bottom: 10px; font-size: 14px; }
.pk li span { color: #8e3a59; font-weight: 700; }
.pk a { display: inline-block; align-self: stretch; text-align: center; padding: 12px 20px; border-radius: 10px; background: #33182a; color: #fff; font-weight: 600; font-size: 14px; text-decoration: none; }
.pk-dua { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; align-items: center; background: #fffdfa; }
.pk-dua img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 80px 16px 16px 16px; }
.pk-ajakan { background: #33182a; color: #e9dce2; }
.pk .pk-ajakan h2 { color: #fff; }
.pk .pk-ajakan a { margin-top: 24px; background: #fff; color: #33182a; }
`;