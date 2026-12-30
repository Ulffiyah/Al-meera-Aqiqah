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
      <style>{css}</style>
      <img src="/logo-putih.png" alt="Aqiqah Almeera" />
      <nav>
        {menu.map(([path, label]) => (
          <NavLink key={path} to={path}>{label}</NavLink>
        ))}
      </nav>
    </header>
  );
}

const css = `
header.navbar { background: #33182a; box-shadow: 0 2px 12px rgba(51, 24, 42, 0.25); }
header.navbar nav a { color: #f3e8ec; border-bottom: 2px solid transparent; padding-bottom: 4px; }
header.navbar nav a:hover { color: #fff; border-bottom-color: #8e3a59; }
header.navbar nav a.active { color: #f0b8cb; border-bottom-color: #f0b8cb; }
`;