import { useEffect, useState } from "react";
import { supabase } from "./supabase";

// Cadangan: foto manual di public/testimoni/1.jpg dst. (dipakai kalau database masih kosong)
const AWAL = [1, 2, 3, 4, 5].map((n) => ({
  id: n,
  src: `/testimoni/${n}.jpg`,
  alt: `Testimoni pelanggan ${n}`,
}));

export function useTestimoni() {
  const [data, setData] = useState(AWAL);
  useEffect(() => {
    supabase.from("testimoni").select("id,nama,foto_url").order("dibuat", { ascending: false })
      .then(({ data: d }) => {
        const berfoto = (d ?? []).filter((r) => r.foto_url);
        if (berfoto.length) {
          setData(berfoto.map((r) => ({ id: r.id, src: r.foto_url, alt: `Testimoni ${r.nama}` })));
        }
      });
  }, []);
  return data;
}
