import { useEffect, useState } from "react";
import { supabase } from "./supabase";

// Semua testimoni dari database (terbaru di atas)
export function useTestimoniData() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    supabase.from("testimoni").select("id,nama,isi,jabatan,foto_url").order("dibuat", { ascending: false })
      .then(({ data }) => setRows(data ?? []));
  }, []);
  return rows;
}
