import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { BERANDA_AWAL } from "../../lib/kontenAwal";

// [nama, label, tipe, petunjuk]
const GRUP = [
  { judul: "Banner paling atas", fields: [
    ["heroAtas", "Teks kecil di atas judul", "text"],
    ["heroJudul", "Judul besar", "text"],
    ["heroIsi", "Kalimat di bawah judul", "textarea"],
  ]},
  { judul: "Aqiqah Terbaik Untuk Buah Hati", fields: [
    ["terbaikJudul", "Judul (warna cokelat)", "text"],
    ["terbaikOranye", "Kata terakhir (warna oranye)", "text"],
    ["kutipan", "Kutipan", "textarea"],
    ["sumberKutipan", "Sumber kutipan", "text"],
    ["terbaikFoto", "Foto di samping", "foto"],
  ]},
  { judul: "Apa Itu Aqiqah?", fields: [
    ["penjelasan", "Penjelasan", "textarea"],
    ["jumlahLaki", "Label jumlah hewan anak laki-laki", "text"],
    ["lakiLaki", "Poin anak laki-laki", "list", "Satu poin per baris"],
    ["jumlahPerempuan", "Label jumlah hewan anak perempuan", "text"],
    ["perempuan", "Poin anak perempuan", "list", "Satu poin per baris"],
  ]},
  { judul: "Jasa Aqiqah & Catering", fields: [
    ["poinJasa", "Poin layanan", "poin", "Satu poin per baris, format: Judul | Penjelasan"],
    ["alasan", "Alasan memilih Almeera", "list", "Satu alasan per baris"],
  ]},
  { judul: "Pilihan Paket Aqiqah", fields: [
    ["pilihanJudul", "Judul bagian", "text"],
    ["pilihanIsi", "Paragraf pengantar", "list", "Satu paragraf per baris"],
    ["pilihan", "Kartu paket", "baris", "Satu kartu per baris, format: Nama | Penjelasan | nama-file-foto.jpg (foto disimpan di folder public/pilihan)"],
  ]},
  { judul: "Testimonial", fields: [
    ["testiJudul", "Judul bagian", "text"],
    ["testiIsi", "Kalimat pengantar", "textarea"],
  ]},
  { judul: "Promo", fields: [
    ["promoJudul", "Judul bagian", "text"],
    ["promoFoto", "Nama file foto", "list", "Satu nama file per baris (foto disimpan di folder public/delivery)"],
  ]},
  { judul: "Kunjungi Kami", fields: [
    ["areaIsi", "Kalimat pengantar wilayah", "textarea"],
    ["areaDaftar", "Daftar kecamatan", "list", "Satu kecamatan per baris"],
  ]},
  { judul: "Berita Terbaru dan Kontak", fields: [
    ["beritaIsi", "Kalimat pengantar berita", "textarea"],
    ["noWA", "Nomor WhatsApp (format 62..., tanpa + dan spasi)", "text"],
  ]},
];
const SEMUA = GRUP.flatMap((g) => g.fields);

const keArray = (t) => t.split("\n").map((s) => s.trim()).filter(Boolean);
const poinKeTeks = (a) => a.map(([j, i]) => `${j} | ${i}`).join("\n");
const teksKePoin = (t) =>
  keArray(t).map((l) => {
    const [j, ...sisa] = l.split("|");
    return [j.trim(), sisa.join("|").trim()];
  });

const keForm = (d) =>
  Object.fromEntries(SEMUA.map(([n, , t]) => [n, t === "list" ? d[n].join("\n") : t === "poin" ? poinKeTeks(d[n]) : t === "baris" ? d[n].map((r) => r.join(" | ")).join("\n") : d[n]]));
const keData = (f) =>
  Object.fromEntries(SEMUA.map(([n, , t]) => [n, t === "list" ? keArray(f[n]) : t === "poin" ? teksKePoin(f[n]) : t === "baris" ? keArray(f[n]).map((l) => l.split("|").map((s) => s.trim())) : f[n]]));

export default function Halaman() {
  const [f, setF] = useState(null);
  const [pesan, setPesan] = useState({ teks: "", ok: true });
  const [proses, setProses] = useState(false);

  useEffect(() => {
    supabase.from("konten").select("value").eq("key", "beranda").maybeSingle()
      .then(({ data }) => setF(keForm({ ...BERANDA_AWAL, ...(data?.value ?? {}) })));
  }, []);

  const ubah = (n, v) => setF((x) => ({ ...x, [n]: v }));

  const unggah = async (n, file) => {
    if (!file) return;
    setProses(true);
    const aman = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `halaman/${Date.now()}-${aman}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) setPesan({ teks: "Gagal unggah foto: " + error.message, ok: false });
    else ubah(n, supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
    setProses(false);
  };

  const simpan = async (e) => {
    e.preventDefault();
    setProses(true);
    const { error } = await supabase
      .from("konten")
      .upsert({ key: "beranda", value: keData(f), diubah: new Date().toISOString() });
    setProses(false);
    setPesan(error ? { teks: "Gagal menyimpan: " + error.message, ok: false } : { teks: "Beranda tersimpan. Buka website dan muat ulang untuk melihat hasilnya.", ok: true });
  };

  if (!f) return <p>Memuat...</p>;

  return (
    <>
      <h1>Halaman: Beranda</h1>
      <p className="rm-kecil">Ubah teks dan foto Beranda di sini. <a href="/" target="_blank" rel="noreferrer">Lihat website ↗</a></p>

      <form className="hl-form" onSubmit={simpan}>
        {GRUP.map((g) => (
          <section className="ad-form" key={g.judul}>
            <h3>{g.judul}</h3>
            {g.fields.map(([n, label, tipe, petunjuk]) => (
              <label key={n}>
                {label}
                {petunjuk && <small className="hl-bantu">{petunjuk}</small>}
                {tipe === "text" && <input value={f[n]} onChange={(e) => ubah(n, e.target.value)} />}
                {tipe === "textarea" && <textarea rows="3" value={f[n]} onChange={(e) => ubah(n, e.target.value)} />}
                {(tipe === "list" || tipe === "poin" || tipe === "baris") && (
                  <textarea rows="6" value={f[n]} onChange={(e) => ubah(n, e.target.value)} />
                )}
                {tipe === "foto" && (
                  <>
                    {f[n] && <img className="ad-pratinjau" src={f[n]} alt="" />}
                    <input type="file" accept="image/*" onChange={(e) => unggah(n, e.target.files[0])} />
                  </>
                )}
              </label>
            ))}
          </section>
        ))}

        <div className="hl-bar">
          <button type="submit" disabled={proses}>{proses ? "Memproses..." : "Simpan Beranda"}</button>
          <button type="button" className="ad-batal" onClick={() => setF(keForm(BERANDA_AWAL))}>
            Kembalikan ke teks awal
          </button>
          {pesan.teks && <span className={pesan.ok ? "ad-pesan" : "pf-salah"}>{pesan.teks}</span>}
        </div>
      </form>
    </>
  );
}