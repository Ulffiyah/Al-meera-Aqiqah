import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export function useKonten(key, awal) {
  const [data, setData] = useState(awal);
  useEffect(() => {
    supabase.from("konten").select("value").eq("key", key).maybeSingle()
      .then(({ data: d }) => { if (d?.value) setData({ ...awal, ...d.value }); });
  }, [key]);
  return data;
}