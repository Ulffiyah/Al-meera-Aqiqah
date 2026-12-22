import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";

export default function Login() {
  const { masuk } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [proses, setProses] = useState(false);

  const kirim = async (e) => {
    e.preventDefault();
    setProses(true);
    setError("");
    const { error } = await masuk(email, password);
    setProses(false);
    if (error) setError("Email atau password salah.");
    else nav("/admin");
  };

  return (
    <main className="login">
      <form className="login-kotak" onSubmit={kirim}>
        <h1>Masuk</h1>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="login-error">{error}</p>}
        <button type="submit" disabled={proses}>{proses ? "Memproses..." : "Masuk"}</button>
      </form>
    </main>
  );
}