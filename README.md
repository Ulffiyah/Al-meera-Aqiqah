# Aqiqah Almeera — Website Company Profile

Website company profile **Aqiqah Almeera** (Aqiqah - Catering - Kambing Guling, Cilacap) yang dibangun ulang dengan React.js.

Pengunjung dapat melihat seluruh halaman tanpa login dan memesan lewat tombol WhatsApp. Isi website dapat diubah melalui halaman admin oleh staf yang memiliki role tertentu (mirip WordPress).

## Fitur

**Sisi pengunjung (tanpa login)**

- Halaman: Beranda, Tentang Kami, Packages, Testimoni, Dekorasi Aqiqah, Blog, Kontak
- Tombol WhatsApp (CTA) melayang di semua halaman
- Tampilan responsif untuk desktop dan HP

**Sisi admin (`/admin`, wajib login)**

- Login satu pintu di `/login` untuk semua role
- Menu admin berbeda untuk tiap role
- Mengubah konten Beranda, Layanan, Testimoni (kartu, banner, galeri), Blog, dan Pengaturan
- Mengelola role akun melalui menu Pengguna (khusus administrator)

## Role dan hak akses

| Menu admin | Administrator | Editor | Penulis | Subscriber |
|---|:---:|:---:|:---:|:---:|
| Ringkasan | ✓ | ✓ | ✓ | ✓ |
| Halaman | ✓ | ✓ | | |
| Layanan | ✓ | ✓ | | |
| Testimoni | ✓ | ✓ | | |
| Blog | ✓ | ✓ | ✓ (artikel sendiri) | |
| Pengaturan | ✓ | ✓ | | |
| Pengguna | ✓ | | | |
| Profil Saya | ✓ | ✓ | ✓ | ✓ |

Pembatasan hak akses berlaku di dua lapis: menu disembunyikan di tampilan, dan database menolak perubahan dari role yang tidak berhak (Row Level Security di Supabase). Pengunjung hanya dapat membaca.

## Teknologi

- [React](https://react.dev) 19 dan [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) untuk navigasi
- [Supabase](https://supabase.com) untuk login, database, dan penyimpanan foto
- [React Icons](https://react-icons.github.io/react-icons/)
- [Oxlint](https://oxc.rs) untuk pemeriksaan kode

## Kebutuhan

- [Node.js](https://nodejs.org) versi LTS terbaru (disarankan 20 ke atas)
- Akun [Supabase](https://supabase.com) (paket gratis cukup)

## Instalasi dan menjalankan

1. Unduh atau salin project, lalu masuk ke foldernya:

   ```bash
   cd Al-meera
   ```

2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Salin `.env.example` menjadi `.env.local`, lalu isi dengan data proyek Supabase Anda (Project Settings → API):

   ```env
   VITE_SUPABASE_URL=isi-dengan-project-url
   VITE_SUPABASE_ANON_KEY=isi-dengan-anon-key
   ```

   > Gunakan **anon key**. Jangan pernah memasukkan *service role key* ke project ini, dan jangan membagikan `.env.local`.

4. Siapkan database (lihat bagian berikutnya).

5. Jalankan mode pengembangan:

   ```bash
   npm run dev
   ```

   Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`.

### Perintah lain

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat versi produksi di folder `dist` |
| `npm run preview` | Menjalankan hasil build secara lokal |
| `npm run lint` | Memeriksa kode dengan Oxlint |

## Menyiapkan database Supabase

1. Buat proyek baru di [supabase.com](https://supabase.com).
2. Buka **SQL Editor**, lalu jalankan isi berkas `supabase/schema.sql` (tabel, fungsi, trigger, aturan akses, dan bucket penyimpanan).
3. Pastikan bucket **`media`** di menu **Storage** berstatus **Public** (dipakai untuk foto yang diunggah dari admin).
4. Di menu **Authentication → Sign In / Providers**, matikan **Allow new users to sign up**. Akun staf dibuat oleh administrator.

Tabel yang digunakan: `profiles`, `konten`, `layanan`, `testimoni`, `banner_testimoni`, `galeri_testimoni`, dan `artikel`.

## Membuat akun administrator pertama

1. Di Supabase buka **Authentication → Users → Add user → Create new user**, isi email dan password, lalu centang **Auto Confirm User**.
2. Baris profil akun dibuat otomatis dengan role `subscriber`. Jadikan administrator lewat **SQL Editor**:

   ```sql
   update public.profiles p set role = 'administrator'
   from auth.users u
   where u.id = p.id and u.email = 'email-anda@contoh.com';
   ```

3. Login di `/login`, lalu buka `/admin`.

Akun berikutnya dibuat dengan cara yang sama (langkah 1), kemudian role-nya diatur dari menu **Pengguna** di admin.

## Struktur folder

```text
Al-meera/
├── public/                # Aset statis: logo, foto, logo asosiasi
│   ├── pilihan/           # Foto kartu paket (Beranda)
│   ├── delivery/          # Foto promo (Beranda)
│   ├── dekorasi/          # Foto halaman Dekorasi Aqiqah
│   ├── orang/             # Foto pelanggan
│   ├── testimoni/         # Foto bawaan galeri testimoni
│   ├── asosiasi/          # Logo asosiasi (HPDKI, ASPAQIN, JULEHA)
│   └── packages/          # Foto halaman Packages
├── src/
│   ├── components/        # Navbar, Footer, tombol WhatsApp, penjaga rute
│   ├── lib/               # Koneksi Supabase, auth, dan hook pengambil data
│   ├── pages/             # Halaman website
│   │   └── admin/         # Halaman-halaman admin
│   ├── App.jsx            # Daftar rute
│   ├── main.jsx           # Titik masuk aplikasi
│   └── index.css          # Gaya global
├── supabase/
│   └── schema.sql         # Struktur database dan aturan akses
├── .env.example           # Contoh variabel lingkungan
├── index.html
├── package.json
└── vite.config.js
```

## Daftar rute

| Alamat | Halaman |
|---|---|
| `/` | Beranda |
| `/tentang-kami` | Tentang Kami |
| `/packages` | Packages |
| `/testimoni` | Testimoni |
| `/blog` | Blog |
| `/kontak` | Kontak |
| `/login` | Login staf |
| `/admin/*` | Admin (hanya role yang berhak) |

## Cara kerja konten

Teks dan foto website dibaca dari database Supabase. Jika data belum diisi atau database tidak dapat dihubungi, website memakai teks bawaan yang tersimpan di kode (`src/lib/kontenAwal.jsx`), sehingga halaman tidak kosong.

## Catatan

- Website ini adalah aplikasi satu halaman (SPA). Judul dan deskripsi halaman diatur lewat kode.
- Foto untuk bagian bertanda "Foto menyusul" disimpan di folder `public/` sesuai nama file yang tertulis di kode atau di menu admin.

## Pembuat

Dikerjakan oleh **Ulfi** sebagai bagian dari program magang di PT WIVI DIGITAL INOVATIF, bagian development.