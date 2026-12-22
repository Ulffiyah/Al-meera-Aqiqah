import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Beranda from "./pages/Beranda";
import TentangKami from "./pages/TentangKami";
import Testimoni from "./pages/Testimoni";
import Packages from "./pages/Packages";
import Dekorasi from "./pages/DekorasiAqiqah";
import Blog from "./pages/Blog";
import ArtikelDetail from "./pages/ArtikelDetail";
import Kontak from "./pages/Kontak";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import RouteAman from "./components/RouteAman";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/tentang-kami" element={<TentangKami />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/testimoni" element={<Testimoni />} />
        <Route path="/dekorasi-aqiqah" element={<Dekorasi />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<ArtikelDetail />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route path="/login" element={<Login />} />
       <Route
               path="/admin/*"
               element={
       <RouteAman roles={["administrator", "editor", "penulis", "subscriber"]}>
       <Admin />
       </RouteAman>
        }
        />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}
