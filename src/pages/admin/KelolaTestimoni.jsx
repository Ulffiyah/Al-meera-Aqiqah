import KelolaDaftar from "./KelolaDaftar";

const BAGIAN = [
  {
    id: "kartu",
    nomor: "1",
    info: "Tampil di bagian 'Apa Kata Mereka Tentang Kami'.",
    props: {
      judul: "Kartu Testimoni", tabel: "testimoni", urut: "dibuat", judulField: "nama",
      fields: [
        { name: "nama", label: "Nama pelanggan", type: "text" },
        { name: "jabatan", label: "Jabatan / keterangan (opsional)", type: "text" },
        { name: "isi", label: "Isi testimoni", type: "textarea" },
        { name: "foto_url", label: "Foto", type: "foto" },
      ],
    },
  },
  {
    id: "banner",
    nomor: "2",
    info: "Tampil di slider paling atas halaman Testimoni. Pakai foto landscape.",
    props: {
      judul: "Banner Testimoni", tabel: "banner_testimoni", urut: "urutan", judulField: "keterangan",
      fields: [
        { name: "keterangan", label: "Keterangan (hanya untuk penanda)", type: "text" },
        { name: "urutan", label: "Urutan (angka kecil tampil lebih dulu)", type: "number" },
        { name: "foto_url", label: "Foto banner", type: "foto" },
      ],
    },
  },
  {
    id: "galeri",
    nomor: "3",
    info: "Tampil di bagian 'Testimoni Lainnya' (screenshot chat pelanggan).",
    props: {
      judul: "Galeri Testimoni", tabel: "galeri_testimoni", urut: "urutan", judulField: "keterangan",
      fields: [
        { name: "keterangan", label: "Keterangan (misal: Chat Bu Rina)", type: "text" },
        { name: "urutan", label: "Urutan (angka kecil tampil lebih dulu)", type: "number" },
        { name: "foto_url", label: "Foto (screenshot testimoni)", type: "foto" },
      ],
    },
  },
];

export default function KelolaTestimoni() {
  return (
    <>
      <h1>Testimoni</h1>
      <p className="ad-tab-info">Halaman Testimoni punya tiga bagian. Masing-masing diatur sendiri di bawah ini.</p>

      <nav className="ad-lompat">
        {BAGIAN.map((b) => (
          <a key={b.id} href={`#bagian-${b.id}`}>{b.nomor}. {b.props.judul}</a>
        ))}
      </nav>

      {BAGIAN.map((b) => (
        <section className="ad-bagian" id={`bagian-${b.id}`} key={b.id}>
          <p className="ad-tab-info">{b.info}</p>
          <KelolaDaftar {...b.props} />
        </section>
      ))}
    </>
  );
}