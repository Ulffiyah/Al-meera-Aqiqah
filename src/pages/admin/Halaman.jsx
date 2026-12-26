import { Link } from "react-router-dom";

// Data contoh, nanti diganti data dari Supabase
const menu = ["Ringkasan", "Konsultasi", "Halaman situs", "Artikel", "Pengguna & peran", "Pengaturan"];

const angka = [
  ["KONSULTASI BARU", 12, "2 masuk hari ini", "pink"],
  ["ARTIKEL TERBIT", 24, "2 terbit minggu ini", "hijau"],
  ["PENGGUNA TIM", 7, "3 peran pengelola", "krem"],
  ["SUBSCRIBER", 186, "12 pelanggan baru", "hijau"],
];

const konsultasi = [
  ["Aqiqah di rumah", "25 tamu · Jakarta Selatan", "Hari ini", "Baru", "pink"],
  ["Paket dan dekorasi", "40 tamu · Depok", "Hari ini", "Ditindaklanjuti", "kuning"],
  ["Nasi kotak keluarga", "30 porsi · Tangerang", "Kemarin", "Selesai", "hijau"],
];

const grafik = [["20 Des", 1], ["21 Des", 2], ["22 Des", 1], ["23 Des", 3], ["24 Des", 2], ["25 Des", 1], ["26 Des", 2]];

const aktivitas = [
  ["Editor menjadwalkan artikel", "Cara memilih menu untuk tamu · Hari ini"],
  ["Admin memperbarui halaman", "Packages · Kemarin"],
];

export default function Dashboard() {
  return (
    <div className="db">
      <style>{css}</style>

      <aside>
        <div>
          <div className="db-logo">✦ Almeera</div>
          <small>PANEL OPERASIONAL</small>
          <nav>
            {menu.map((m, i) => (
              <button key={m} className={i === 0 ? "aktif" : ""}>{m}</button>
            ))}
          </nav>
        </div>
        <div className="db-bawah">
          <small>AKSES ADMIN</small>
          <Link to="/">Kembali ke situs ↗</Link>
        </div>
      </aside>

      <div className="db-utama">
        <header>
          <span>Panel operasional / <b>Ringkasan</b></span>
          <span className="db-akun"><i className="db-tag pink">Admin</i><button>Akun saya</button></span>
        </header>

        <div className="db-isi">
          <div className="db-judul">
            <div>
              <span className="db-label">ALMEERA / DASHBOARD</span>
              <h1>Ringkasan situs</h1>
              <p>Pantau permintaan konsultasi, artikel, dan anggota tim Almeera.</p>
            </div>
            <button className="db-undang">Undang anggota</button>
          </div>

          <div className="db-angka">
            {angka.map(([label, nilai, ket, warna]) => (
              <section key={label}>
                <span className="db-label">{label}</span>
                <strong>{nilai}</strong>
                <i className={`db-tag ${warna}`}>{ket}</i>
              </section>
            ))}
          </div>

          <section>
            <div className="db-judul">
              <div><h2>Konsultasi terbaru</h2><p>Permintaan masuk dari formulir situs.</p></div>
              <button>Lihat semua ↗</button>
            </div>
            <div className="db-geser">
              <table>
                <thead><tr><th>Kebutuhan acara</th><th>Masuk</th><th>Status</th><th>Tindakan</th></tr></thead>
                <tbody>
                  {konsultasi.map(([judul, ket, masuk, status, warna]) => (
                    <tr key={judul}>
                      <td><b>{judul}</b><br />{ket}</td>
                      <td>{masuk}</td>
                      <td><i className={`db-tag ${warna}`}>{status}</i></td>
                      <td><button className="db-teks">Lihat detail</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="db-dua">
            <section>
              <h2>Konsultasi 7 hari</h2>
              <p>Jumlah permintaan per hari</p>
              <div className="db-grafik">
                {grafik.map(([tgl, n]) => (
                  <div key={tgl}>
                    <span>{n}</span>
                    <div className={n === 3 ? "puncak" : ""} style={{ height: n * 14 }} />
                    <span>{tgl}</span>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h2>Aktivitas tim</h2>
              {aktivitas.map(([judul, ket]) => (
                <div className="db-aktivitas" key={judul}><b>{judul}</b><p>{ket}</p></div>
              ))}
            </section>
          </div>
          <p>Contoh tampilan · data ilustrasi</p>
        </div>
      </div>
    </div>
  );
}

const css = `
.db { position: fixed; inset: 0; z-index: 999; display: flex; background: #fffcf8; color: #5c4a52; font: 13px Inter, sans-serif; text-align: left; }
.db * { box-sizing: border-box; }
.db h1, .db h2, .db strong, .db-logo { font-family: "Playfair Display", serif; font-weight: 400; color: #33182a; margin: 0; }
.db h1 { font-size: 34px; margin: 6px 0; }
.db h2 { font-size: 21px; }
.db p { margin: 4px 0; font-size: 12px; }
.db i { font-style: normal; }
.db aside { width: 190px; flex-shrink: 0; background: #33182a; color: #fff; padding: 20px 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; overflow-y: auto; }
.db .db-logo { color: #fff; font-size: 24px; }
.db aside small { font-size: 9px; letter-spacing: 2px; }
.db nav { display: flex; flex-direction: column; gap: 6px; margin-top: 20px; }
.db button { font: inherit; font-size: 12px; background: #fff; color: #33182a; border: 1px solid #e6d9d0; border-radius: 4px; padding: 8px 12px; cursor: pointer; }
.db nav button { background: transparent; color: #fff; border: 0; text-align: left; }
.db nav button.aktif { background: #5c3449; }
.db-bawah { display: flex; flex-direction: column; gap: 8px; }
.db-bawah a { color: #fff; text-decoration: none; }
.db-utama { flex: 1; min-width: 0; overflow-y: auto; }
.db header { display: flex; justify-content: space-between; align-items: center; padding: 10px 20px; border-bottom: 1px solid #efe4da; }
.db-akun { display: flex; align-items: center; gap: 8px; }
.db-isi { padding: 20px; display: flex; flex-direction: column; gap: 14px; }
.db section { background: #fffdfa; border: 1px solid #eadfd8; border-radius: 6px; padding: 14px; }
.db-label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 1.5px; color: #8e3a59; }
.db-judul { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }
.db button.db-undang { background: #7d3b58; border-color: #7d3b58; color: #fff; }
.db-angka { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.db-angka strong { display: block; font-size: 26px; margin: 8px 0; }
.db-tag { display: inline-block; border-radius: 20px; padding: 3px 9px; font-size: 10px; font-weight: 600; }
.db-tag.pink { background: #f1dfe7; color: #7d3b58; }
.db-tag.hijau { background: #e0eee5; color: #2f6b4a; }
.db-tag.kuning { background: #f8ead6; color: #8a5a1f; }
.db-tag.krem { background: #f6f0e8; }
.db-geser { overflow-x: auto; }
.db table { width: 100%; min-width: 500px; border-collapse: collapse; font-size: 12px; margin-top: 10px; }
.db th, .db td { text-align: left; padding: 9px 8px; border-bottom: 1px solid #efe4da; }
.db th { background: #f8f2ea; font-size: 11px; }
.db button.db-teks { border: 0; background: none; padding: 0; color: #7d3b58; font-weight: 600; }
.db-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.db-grafik { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 12px; }
.db-grafik > div { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 10px; }
.db-grafik > div > div { width: 18px; background: #c095a9; border-radius: 3px 3px 0 0; }
.db-grafik > div > div.puncak { background: #7d3b58; }
.db-aktivitas { padding: 9px 0; border-bottom: 1px solid #efe4da; }
@media (max-width: 760px) {
  .db { flex-direction: column; }
  .db aside { width: 100%; max-height: 40vh; }
  .db nav { flex-direction: row; flex-wrap: wrap; }
  .db-dua { grid-template-columns: 1fr; }
}
`;