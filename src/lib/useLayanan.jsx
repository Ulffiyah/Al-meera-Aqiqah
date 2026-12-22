import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { ikonEl } from "./ikon";

const AWAL = [
  ["centang", "Teregistered", "Aqiqah Almeera terdaftar di HKI, ASPAQIN, HPDKI, dan JULEHA."],
  ["kambing", "Kambing + Masak Saja", "Paket siap saji: kambing + masak, menu sesuai permintaan, dikemas praktis."],
  ["nasibox", "Kambing + Masak + Nasi Box", "Paket nasi box/catering aqiqah dengan rasa dan kemasan terjamin."],
  ["kamera", "Dokumentasi Foto+Video", "Transparansi hewan aqiqah hingga proses penyembelihan, tersedia dokumentasi."],
  ["truk", "Siap Antar", "Siap antar ke lokasi dan bantu penyaluran donasi ke yayasan atau panti asuhan."],
].map(([k, j, i]) => [ikonEl(k), j, i]);

export function useLayanan() {
  const [data, setData] = useState(AWAL);
  useEffect(() => {
    supabase.from("layanan").select("ikon,judul,deskripsi,foto_url").order("urutan", { ascending: true })
      .then(({ data: d }) => {
        if (!d?.length) return;
        setData(
          d.map((r) => [
            r.foto_url ? <img className="layanan-foto" src={r.foto_url} alt={r.judul} /> : ikonEl(r.ikon),
            r.judul,
            r.deskripsi ?? "",
          ])
        );
      });
  }, []);
  return data;
}