export default function DaftarHalaman({ halaman, data, onUbah }) {
  return (
    <div className="dh">
      <style>{css}</style>
      <header>
        <h1>Halaman situs</h1>
        <p>Pilih halaman yang mau diubah teks atau fotonya.</p>
      </header>
      <div className="dh-grid">
        {halaman.map((h) => {
          const foto = h.foto.map(([k]) => data[k]).filter(Boolean);
          return (
            <article key={h.id}>
              <div className="dh-sampul">
                {foto[0] ? <img src={foto[0]} alt={h.nama} /> : <span>{h.nama.charAt(0)}</span>}
                <i className={foto.length === h.foto.length ? "lengkap" : ""}>{foto.length}/{h.foto.length} foto</i>
              </div>
              <div className="dh-isi">
                <h2>{h.nama}</h2>
                <small>{h.alamat}</small>
                <div className="dh-aksi">
                  <button type="button" onClick={() => onUbah(h.id)}>Ubah</button>
                  <a href={h.alamat} target="_blank" rel="noreferrer">Lihat &#8599;</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

const css = `
.dh { max-width: 1100px; margin: 0 auto; color: #5c4a52; }
.dh * { box-sizing: border-box; }
.dh header { margin-bottom: 24px; padding: 28px; border: 1px solid #eadfd8; border-radius: 18px; background: linear-gradient(120deg, #fffdfa, #f8ebef); }
.dh h1 { margin: 0 0 6px; font-size: 32px; }
.dh p { margin: 0; }
.dh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
.dh article { overflow: hidden; background: #fff; border: 1px solid #eadfd8; border-radius: 18px; transition: transform 0.2s, box-shadow 0.2s; }
.dh article:hover { transform: translateY(-4px); box-shadow: 0 10px 24px rgba(51, 24, 42, 0.12); }
.dh-sampul { position: relative; height: 170px; display: flex; align-items: center; justify-content: center; background: #f1dfe7; }
.dh-sampul img { width: 100%; height: 100%; object-fit: cover; }
.dh-sampul span { font: 56px "Playfair Display", serif; color: #7d3b58; }
.dh-sampul i { position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 20px; font-style: normal; font-size: 11px; font-weight: 600; background: #f8ead6; color: #8a5a1f; }
.dh-sampul i.lengkap { background: #e0eee5; color: #2f6b4a; }
.dh-isi { padding: 18px 20px 20px; }
.dh h2 { margin: 0 0 2px; font-size: 20px; }
.dh small { color: #8a737d; }
.dh-aksi { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; }
.ad .ad-isi .dh button { margin: 0; padding: 10px 28px; border: 0; border-radius: 8px; background: #7d3b58; color: #fff; font-weight: 600; cursor: pointer; }
.ad .ad-isi .dh a { font-size: 13px; font-weight: 600; color: #7d3b58; text-decoration: none; }
`;