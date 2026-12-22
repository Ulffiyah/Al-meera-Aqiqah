import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

const FIELD = [
  ["wa", "Nomor WhatsApp (format 62..., tanpa + dan spasi)"],
  ["telepon", "Telepon tampilan"],
  ["alamat", "Alamat kantor"],
  ["jam", "Jam operasional"],
  ["instagram", "Link Instagram"],
  ["facebook", "Link Facebook"],
  ["tiktok", "Link TikTok"],
  ["seo_judul", "Judul website (SEO)"],
  ["seo_deskripsi", "Deskripsi website (SEO)"],
];

const AWAL = {
  wa: "6282121240025",
  telepon: "0821-2124-0025",
  alamat: "",
  jam: "Senin - Sabtu, 07.00 - 21.00 WIB",
  instagram: "",
  facebook: "",
  tiktok: "",
  seo_judul: "Aqiqah Almeera - Aqiqah, Catering & Kambing Guling",
  seo_deskripsi: "",
};

export default function Pengaturan() {
  const [form, setForm] = useState(AWAL);
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    supabase.from("konten").select("value").eq("key", "pengaturan").maybeSingle()
      .then(({ data }) => data && setForm({ ...AWAL, ...data.value }));
  }, []);

  const simpan = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from("konten")
      .upsert({ key: "pengaturan", value: form, diubah: new Date().toISOString() });
    setPesan(error ? "Gagal menyimpan: " + error.message : "Pengaturan tersimpan.");
  };

  return (
    <>
      <h1>Pengaturan</h1>
      <form className="ad-form" onSubmit={simpan}>
        {FIELD.map(([nama, label]) => (
          <label key={nama}>
            {label}
            {nama === "seo_deskripsi" ? (
              <textarea rows="3" value={form[nama]} onChange={(e) => setForm({ ...form, [nama]: e.target.value })} />
            ) : (
              <input value={form[nama]} onChange={(e) => setForm({ ...form, [nama]: e.target.value })} />
            )}
          </label>
        ))}
        <button type="submit">Simpan</button>
        {pesan && <p className="ad-pesan">{pesan}</p>}
      </form>
    </>
  );
}