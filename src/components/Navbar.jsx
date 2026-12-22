import { NavLink } from "react-router-dom";

const menu = [
  ["/", "Beranda"],
  ["/tentang-kami", "Tentang Kami"],
  ["/packages", "Packages"],
  ["/testimoni", "Testimoni"],
  ["/dekorasi-aqiqah", "Dekorasi Aqiqah"],
  ["/blog", "Blog"],
  ["/kontak", "Kontak"],
];

export default function Navbar() {
  return (
    <header className="navbar">
      <img src="/logo-putih.png" alt="Aqiqah Almeera" />
      <nav>
        {menu.map(([path, label]) => (
          <NavLink key={path} to={path}>{label}</NavLink>
        ))}
      </nav>
    </header>
  );
}