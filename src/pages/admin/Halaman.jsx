import DaftarHalaman from "../../components/DaftarHalaman";
import { TEMA_AWAL } from "../../lib/temaAwal";
import DaftarBagian from "../../components/DaftarBagian";
import { PAKET_AWAL } from "../../lib/paketAwal";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { BERANDA_AWAL } from "../../lib/kontenAwal";

const HALAMAN = [
  {
    id: "beranda", nama: "Beranda", alamat: "/", kunci: "tambahan",
    teks: [
      ["hrLabel", "Label kecil di atas judul"], ["hrBaris1", "Judul baris 1"],
      ["hrBaris2", "Judul baris 2 (miring)"], ["hrIsi", "Paragraf pembuka"],
      ["hrTombol1", "Tombol 1"], ["hrTombol2", "Tombol 2"],
      ["hrKet1", "Keterangan foto kiri"], ["hrKet2", "Keterangan foto kanan"],
      ["inspirasiJudul", "Judul Inspirasi Acara"], ["noWA", "Nomor WhatsApp (628...)"],
    ],
    foto: [["hrFoto", "Foto utama (paling atas)"], ["dekorFoto", "Foto Inspirasi Acara"]],
  },
  {
    id: "tentang", nama: "Tentang Kami", alamat: "/tentang-kami", kunci: "tentangTambahan",
    teks: [["tentangJudul", "Judul pembuka"], ["tentangIsi", "Paragraf pembuka"]],
    foto: [["tentangFoto1", "Foto atas"], ["tentangFoto2", "Foto bawah"]],
  },
  {
    id: "testimoni", nama: "Testimoni", alamat: "/testimoni", kunci: "testimoniTambahan",
    teks: [
      ["tsJudul", "Judul halaman"], ["tsKutipanIsi", "Kutipan besar di atas"], ["tsKutipanNama", "Nama pemberi kutipan"],
      ["tsDaftarJudul", "Judul daftar testimoni"], ["tsSituasiJudul", "Judul bagian tengah"], ["tsSituasiIsi", "Teks bagian tengah"],
    ],
    foto: [["tsFoto", "Foto bagian tengah"]],
  },
  {
    id: "paket", nama: "Packages", alamat: "/packages", kunci: "paketDaftar", judulBagian: "Daftar paket (baris pertama teks = keterangan, baris berikutnya = isi paket)",
    teks: [["pkJudul", "Judul halaman"], ["pkIsi", "Paragraf pembuka"], ["pkSajianJudul", "Judul hidangan"], ["pkSajianIsi", "Teks hidangan"]],
    foto: [["pkFoto", "Foto hidangan"]],
  },
  {
    id: "dekorasi", nama: "Dekorasi Aqiqah", alamat: "/dekorasi", kunci: "temaDaftar",
    teks: [["dkJudul", "Judul halaman"], ["dkIsi", "Paragraf pembuka"], ["dkDetailJudul", "Judul detail"], ["dkDetailIsi", "Teks detail"]],
    foto: [["dkDetailFoto", "Foto detail"]],
  },
  {
    id: "kontak", nama: "Kontak", alamat: "/kontak", kunci: "kontakTambahan",
    teks: [["ktJudul", "Judul halaman"], ["ktIsi", "Paragraf pembuka"]],
    foto: [["ktFoto", "Foto"]],
  },
];

export default function Halaman() {
  const [data, setData] = useState(null);
  const [aktif, setAktif] = useState(null);
  const [pesan, setPesan] = useState("");
  const [sibuk, setSibuk] = useState(false);

  useEffect(() => {
    supabase.from("konten").select("value").eq("key", "beranda").maybeSingle()
      .then(({ data: d, error }) => {
        if (error) setPesan("Gagal memuat: " + error.message);
        else setData({ paketDaftar: PAKET_AWAL, temaDaftar: TEMA_AWAL, ...BERANDA_AWAL, ...d?.value });
      });
  }, []);

  const ubah = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const ubahBagian = (id, k, v) =>
    setData((d) => {
      const hasil = { ...d };
      ["tambahan", "tentangTambahan", "testimoniTambahan", "paketDaftar"].forEach((key) => {
        if (d[key]) hasil[key] = d[key].map((b) => (b.id === id ? { ...b, [k]: v } : b));
      });
      return hasil;
    });

  const upload = async (e, pakai) => {
    const file = e.target.files[0];
    if (!file) return;
    setSibuk(true);
    setPesan("Mengunggah foto...");
    const path = `beranda/${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) setPesan("Gagal unggah: " + error.message);
    else {
      pakai(supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
      setPesan("Foto terunggah. Klik Simpan.");
    }
    setSibuk(false);
  };

  const simpan = async () => {
    setSibuk(true);
    const { error } = await supabase.from("konten")
      .upsert({ key: "beranda", value: data }, { onConflict: "key" }).select().single();
    setPesan(error ? "Gagal menyimpan: " + error.message : "Perubahan tersimpan ✓");
    setSibuk(false);
  };

  if (!data) return <p>{pesan || "Memuat..."}</p>;

  const fotoInput = (label, url, pakai) => (
    <label key={label}>
      {label}
      {url ? <img src={url} alt={label} /> : <small>Belum ada foto</small>}
      <input type="file" accept="image/*" disabled={sibuk} onChange={(e) => upload(e, pakai)} />
    </label>
  );

  const h = HALAMAN.find((x) => x.id === aktif);

  if (!h) return <DaftarHalaman halaman={HALAMAN} data={data} onUbah={(id) => { setPesan(""); setAktif(id); }} />;


  return (
    <div className="hl">
      <style>{css}</style>
      <div className="hl-aksi">
        <button className="garis" onClick={() => setAktif(null)}>← Daftar halaman</button>
        <button disabled={sibuk} onClick={simpan}>Simpan</button>
      </div>
      <h1>{h.nama}</h1>
      {pesan && <b>{pesan}</b>}

      <section>
        <h2>Teks</h2>
        <small>Kalau dikosongkan di Tentang Kami, teks asli yang tampil.</small>
        {h.teks.map(([k, label]) => (
          <label key={k}>
            {label}
            {k.endsWith("Isi") ? (
              <textarea rows="4" value={data[k] || ""} onChange={(e) => ubah(k, e.target.value)} />
            ) : (
              <input value={data[k] || ""} onChange={(e) => ubah(k, e.target.value)} />
            )}
          </label>
        ))}
      </section>

      <section>
        <h2>Foto</h2>
        {h.foto.map(([k, label]) => fotoInput(label, data[k], (url) => ubah(k, url)))}
      </section>

      <DaftarBagian key={h.id} judul={h.id === "paket" ? "Daftar paket" : h.id === "dekorasi" ? "Daftar tema" : "Bagian tambahan"} daftar={data[h.kunci] || []} onChange={(isi) => ubah(h.kunci, isi)} upload={upload} sibuk={sibuk} />
    </div>
  );
}

const css = `
.hl { max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; font-size: 14px; }
.hl h1, .hl h2 { margin: 0; }
.hl section { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: 24px; background: #fff; border: 1px solid #eadfd8; border-radius: 16px; }
.hl label, .hl-bagian { display: flex; flex-direction: column; gap: 6px; width: 100%; margin: 0; font-weight: 600; }
.hl input, .hl textarea { box-sizing: border-box; width: 100%; padding: 11px; font: inherit; border: 1px solid #e6d9d0; border-radius: 8px; }
.hl label img, .hl-thumb img { width: 160px; height: 110px; object-fit: cover; border-radius: 8px; }
.hl-thumb, .hl-aksi { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.ad .ad-isi .hl button { padding: 10px 20px; border: 1px solid #7d3b58; border-radius: 8px; background: #7d3b58; color: #fff; font-weight: 600; cursor: pointer; }
.ad .ad-isi .hl button.garis { background: #fff; color: #7d3b58; }
`;