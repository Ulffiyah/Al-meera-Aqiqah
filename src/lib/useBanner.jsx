import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export function useBanner() {
  const [daftar, setDaftar] = useState([]);
  useEffect(() => {
    let batal = false;
    supabase
      .from("banner_testimoni")
      .select("*")
      .order("urutan", { ascending: true })
      .order("dibuat", { ascending: false })
      .then(({ data, error }) => {
        if (!batal && !error && data) setDaftar(data);
      });
    return () => { batal = true; };
  }, []);
  return daftar;
}