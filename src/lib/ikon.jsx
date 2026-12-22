import {
  FaRegCheckCircle, FaHorse, FaConciergeBell, FaCamera, FaTruck,
  FaStar, FaHeart, FaPaintRoller, FaTags, FaHandHoldingHeart,
} from "react-icons/fa";

export const IKON = {
  centang: { label: "Centang (terdaftar)", el: <FaRegCheckCircle /> },
  kambing: { label: "Kambing", el: <FaHorse /> },
  nasibox: { label: "Nasi box / catering", el: <FaConciergeBell /> },
  kamera: { label: "Kamera (dokumentasi)", el: <FaCamera /> },
  truk: { label: "Truk (antar)", el: <FaTruck /> },
  bintang: { label: "Bintang", el: <FaStar /> },
  hati: { label: "Hati", el: <FaHeart /> },
  dekorasi: { label: "Dekorasi", el: <FaPaintRoller /> },
  harga: { label: "Harga", el: <FaTags /> },
  sedekah: { label: "Berbagi / donasi", el: <FaHandHoldingHeart /> },
};

export const ikonEl = (kunci) => (IKON[kunci] ?? IKON.centang).el;
