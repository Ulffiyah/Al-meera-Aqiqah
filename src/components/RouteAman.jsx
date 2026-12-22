import { Navigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";

export default function RouteAman({ roles, children }) {
  const { session, profil, role, loading } = useAuth();

  if (loading) return <p style={{ padding: 40 }}>Memuat...</p>;
  if (!session) return <Navigate to="/login" replace />;

  if (!roles.includes(role)) {
    return (
      <div style={{ padding: 40, lineHeight: 1.8 }}>
        <h2>Akses ditolak (mode debug)</h2>
        <p>Email login: <b>{session.user.email}</b></p>
        <p>User ID: <b>{session.user.id}</b></p>
        <p>Profil terbaca: <b>{profil ? "ya" : "TIDAK (kosong)"}</b></p>
        <p>Role terbaca: <b>{String(role)}</b></p>
        <p>Role yang diizinkan: <b>{roles.join(", ")}</b></p>
      </div>
    );
  }
  return children;
}