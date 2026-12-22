import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "./supabase";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = masih mengecek
  const [profil, setProfil] = useState(null);
  const [selesaiUntuk, setSelesaiUntuk] = useState(null); // id user yang profilnya sudah dicek

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setProfil(null); setSelesaiUntuk(null); return; }
    const id = session.user.id;
    supabase.from("profiles").select("*").eq("id", id).maybeSingle()
      .then(({ data, error }) => {
        if (error) console.error("Gagal ambil profil:", error.message);
        setProfil(data ?? null);
        setSelesaiUntuk(id);
      });
  }, [session]);

  // Loading selama sesi belum dicek, atau ada sesi tapi profilnya belum selesai diambil
  const loading =
    session === undefined || (!!session && selesaiUntuk !== session.user.id);

  const value = {
    session,
    profil,
    role: profil?.role ?? null,
    loading,
    masuk: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    keluar: () => supabase.auth.signOut(),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}