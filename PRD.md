# PRD.md
# PRODUCT REQUIREMENTS DOCUMENT
## Website Tas Kulit

**Versi:** 1.0  
**Platform:** Website company profile dan katalog produk  
**Teknologi:** HTML5, CSS3, Vanilla JavaScript  
**Bahasa:** Indonesia  
**Kata kunci utama:** Tas Kulit  
**Konsep desain:** Premium Leather Goods  
**Fokus optimasi:** SEO, AEO, dan GEO

---

## 1. Project Overview

### 1.1 Nama Project
Website Tas Kulit.

Nama brand sementara: **Leather House**. Nama ini dapat diganti sesuai identitas bisnis.

### 1.2 Deskripsi
Website ini digunakan untuk memperkenalkan bisnis tas kulit, menampilkan koleksi dan portofolio produk, memberikan informasi tentang brand, menyediakan artikel edukasi, serta memudahkan calon pelanggan berkonsultasi atau memesan melalui WhatsApp.

Website menggunakan nuansa cokelat, tan, beige, dan cream untuk menciptakan kesan hangat, elegan, premium, dan profesional.

### 1.3 Tujuan
1. Memperkenalkan brand dan bisnis tas kulit.
2. Membangun kepercayaan calon pelanggan.
3. Menampilkan koleksi, kategori, dan portofolio tas kulit.
4. Menyediakan informasi produk dan pilihan paket/koleksi.
5. Meningkatkan pertanyaan dan prospek melalui WhatsApp.
6. Meningkatkan visibilitas organik untuk kata kunci relevan.
7. Menyajikan informasi yang mudah dipahami mesin pencari dan sistem berbasis AI.

### 1.4 Target Audience
- Pria dan wanita yang mencari tas kulit.
- Profesional dan pekerja kantoran.
- Penggemar fashion dan produk kulit.
- Pembeli tas kerja, tas harian, atau hadiah.
- Pelanggan yang mencari tas kulit custom.
- Pelanggan yang mengutamakan desain, fungsi, dan kualitas.

---

## 2. Struktur Website

Website memiliki enam menu navigasi dan satu halaman beranda. **Menu Beranda tidak ditampilkan di navbar.** Pengunjung kembali ke beranda dengan mengeklik logo atau nama brand.

### 2.1 Beranda (`index.html`)
Tujuan: memperkenalkan brand dan mengarahkan pengunjung ke koleksi atau WhatsApp.

Konten:
- Hero dengan headline: **“Tas Kulit Elegan untuk Gaya dan Karakter yang Berkelas”**.
- Deskripsi singkat brand dan produk.
- CTA “Jelajahi Koleksi” dan “Konsultasi WhatsApp”.
- Foto utama produk tas kulit.
- Keunggulan atau nilai brand.
- Koleksi produk unggulan.
- Preview tentang brand.
- Preview portofolio.
- Testimoni pelanggan asli, jika tersedia.
- FAQ singkat.
- CTA penutup.

### 2.2 Tentang (`tentang.html`)
Tujuan: membangun kepercayaan dan menjelaskan identitas brand.

Konten:
- Profil dan cerita brand.
- Sejarah usaha, jika tersedia.
- Filosofi desain.
- Visi dan misi.
- Informasi material dan proses produksi yang benar.
- Komitmen kualitas.
- Foto brand, produk, atau proses pengerjaan.
- CTA WhatsApp.

### 2.3 Portofolio (`portofolio.html`)
Tujuan: menampilkan koleksi, hasil produksi, dan variasi desain.

Kategori yang dapat digunakan:
- Semua Produk.
- Tas Kulit Pria.
- Tas Kulit Wanita.
- Tas Kerja.
- Tote Bag.
- Sling Bag.
- Backpack.
- Dompet Kulit.
- Custom Leather Goods.

Fitur:
- Grid galeri responsif.
- Filter kategori menggunakan JavaScript.
- Efek hover gambar.
- Lightbox untuk melihat gambar lebih besar.
- Nama dan deskripsi singkat produk.
- CTA konsultasi WhatsApp.

Setiap gambar wajib memiliki `alt` yang deskriptif dan sesuai isi gambar.

### 2.4 Blog (`blog.html`)
Tujuan: memberikan edukasi dan menjangkau pencarian informasi.

Ide artikel:
1. Cara Memilih Tas Kulit Berkualitas.
2. Perbedaan Kulit Asli dan Kulit Sintetis.
3. Tips Merawat Tas Kulit Agar Awet.
4. Rekomendasi Tas Kulit untuk Kerja.
5. Cara Membersihkan dan Menyimpan Tas Kulit.
6. Jenis Material Kulit untuk Tas.
7. Tips Memilih Tas Kulit Pria.
8. Inspirasi Tas Kulit Wanita.
9. Panduan Memilih Tas Kulit untuk Hadiah.

Fitur:
- Daftar dan kategori artikel.
- Thumbnail, judul, ringkasan, dan tanggal publikasi.
- Halaman detail untuk setiap artikel.
- Artikel terkait.
- Breadcrumb.
- FAQ jika relevan.

Setiap artikel harus memiliki URL sendiri, konten orisinal, dan metadata unik.

### 2.5 Paket (`paket.html`)
Tujuan: mengelompokkan koleksi berdasarkan gaya atau kebutuhan pelanggan.

Kategori contoh:

**Essential Collection**
- Model minimalis.
- Desain sederhana.
- Untuk aktivitas harian.

**Classic Collection**
- Model klasik dan elegan.
- Untuk kebutuhan kerja atau formal.

**Premium Collection**
- Koleksi lebih eksklusif.
- Detail desain dan spesifikasi yang dijelaskan secara akurat.
- Cocok untuk hadiah atau kebutuhan khusus.

**Custom Collection**
- Konsultasi model dan desain.
- Penyesuaian spesifikasi jika layanan tersedia.
- Konsultasi kebutuhan dan harga.

Fitur:
- Kartu koleksi.
- Foto dan nama produk.
- Deskripsi dan spesifikasi.
- Harga aktual jika tersedia.
- Tombol konsultasi WhatsApp.

Jangan membuat harga, bahan, garansi, atau klaim kualitas fiktif. Jika harga belum ditentukan, gunakan “Hubungi Kami untuk Harga”.

### 2.6 Contact (`contact.html`)
Tujuan: memudahkan pelanggan menghubungi bisnis.

Nomor WhatsApp utama: **6282131087971**  
Link WhatsApp: `https://wa.me/6282131087971`

Konten:
- Informasi WhatsApp.
- Email bisnis (diisi setelah tersedia).
- Alamat bisnis (diisi setelah tersedia).
- Jam operasional (diisi setelah tersedia).
- Form kontak.
- Google Maps jika lokasi fisik tersedia.

Field formulir:
- Nama.
- Nomor WhatsApp.
- Email (opsional).
- Pilihan kebutuhan/produk.
- Pesan.

Form divalidasi dengan JavaScript dan dapat menyusun pesan WhatsApp. Karena versi awal tidak memakai backend, form tidak menyimpan atau mengirim data ke database.

---

## 3. Persyaratan Navigasi

Menu navbar:
- Logo/nama brand.
- Tentang.
- Portofolio.
- Blog.
- Paket.
- Contact.
- CTA WhatsApp.

Ketentuan:
1. Tidak ada item menu “Beranda”.
2. Logo/nama brand selalu mengarah ke `index.html`.
3. Navbar sticky saat halaman di-scroll.
4. Navbar mobile menggunakan hamburger menu.
5. Tautan memiliki indikator hover dan fokus keyboard.
6. Navigasi konsisten di semua halaman.

---

## 4. SEO Requirements

### 4.1 Kata Kunci
Kata kunci utama:
- Tas Kulit.

Kata kunci pendukung:
- Tas Kulit Asli.
- Tas Kulit Pria.
- Tas Kulit Wanita.
- Tas Kerja Kulit.
- Tas Kulit Premium.
- Tas Kulit Custom.
- Tote Bag Kulit.
- Sling Bag Kulit.
- Dompet Kulit.
- Produsen Tas Kulit.

Gunakan kata kunci secara alami sesuai isi halaman. Hindari keyword stuffing.

### 4.2 Implementasi SEO
- Unique `<title>` dan meta description untuk setiap halaman.
- Satu H1 utama yang relevan pada setiap halaman.
- Struktur heading H1–H3 yang logis.
- URL deskriptif dan konsisten.
- Canonical URL.
- Alt text untuk gambar informatif.
- Internal linking antarhalaman dan artikel.
- Breadcrumb.
- Open Graph metadata.
- Twitter Card metadata.
- Structured data JSON-LD yang sesuai konten.
- Gambar WebP/AVIF dengan ukuran yang sesuai.
- Mobile-friendly layout.
- Optimasi Core Web Vitals.
- `robots.txt` dan `sitemap.xml`.
- Verifikasi dan pemantauan melalui Google Search Console setelah domain aktif.

Contoh SEO title beranda:
`Tas Kulit Elegan dan Berkualitas | Leather House`

Contoh meta description:
`Temukan koleksi tas kulit dengan beragam model untuk kerja dan aktivitas harian. Lihat koleksi dan konsultasikan kebutuhan Anda melalui WhatsApp.`

Sesuaikan seluruh klaim dengan fakta bisnis yang sebenarnya.

---

## 5. AEO Requirements

AEO (Answer Engine Optimization) berfokus pada penyajian jawaban yang jelas untuk pertanyaan pengguna.

Implementasi:
1. Buat bagian FAQ yang relevan.
2. Gunakan heading berbentuk pertanyaan.
3. Awali jawaban dengan respons langsung dan ringkas.
4. Tambahkan penjelasan pendukung yang faktual.
5. Gunakan daftar, tabel, dan heading bila membantu pemahaman.
6. Cantumkan spesifikasi produk yang benar dan konsisten.
7. Gunakan structured data hanya jika sesuai dengan konten yang terlihat.

Contoh FAQ:
- Apa yang dimaksud dengan tas kulit?
- Bagaimana cara memilih tas kulit?
- Apa perbedaan kulit asli dan kulit sintetis?
- Bagaimana cara merawat tas kulit?
- Apakah tersedia tas kulit custom?
- Bagaimana cara memesan produk?

Jangan menambahkan markup FAQ atau klaim yang tidak didukung konten halaman.

---

## 6. GEO Requirements

GEO (Generative Engine Optimization) bertujuan membuat informasi brand dan konten lebih mudah dipahami oleh sistem pencarian berbasis AI. GEO tidak menjamin website akan dikutip atau direkomendasikan oleh platform AI.

Implementasi:
- Gunakan nama brand, deskripsi, dan informasi kontak secara konsisten.
- Sediakan profil bisnis yang lengkap dan faktual.
- Jelaskan produk dengan informasi spesifik: model, ukuran, material, fungsi, dan perawatan jika datanya tersedia.
- Buat konten orisinal yang menjawab kebutuhan pembaca.
- Tampilkan penulis atau penanggung jawab artikel jika relevan.
- Cantumkan sumber tepercaya untuk informasi edukatif.
- Gunakan HTML semantik dan structured data yang akurat.
- Jika bisnis memiliki lokasi fisik, tampilkan alamat dan area layanan yang benar.
- Pastikan informasi bisnis di website konsisten dengan profil bisnis resmi lainnya.

---

## 7. Robots.txt dan Sitemap.xml

Kedua file wajib ditempatkan di root direktori website.

### `robots.txt`
Fungsi:
- Memberikan instruksi crawling kepada crawler.
- Mengizinkan crawling halaman publik.
- Menyebutkan lokasi sitemap.

Contoh isi awal:

```txt
User-agent: *
Allow: /

Sitemap: https://www.domainanda.com/sitemap.xml
```

Ganti domain contoh dengan domain produksi. Jangan memblokir file CSS, JavaScript, atau gambar yang dibutuhkan untuk merender halaman.

### `sitemap.xml`
Fungsi:
- Mendaftarkan URL publik yang canonical.
- Membantu mesin pencari menemukan halaman.
- Diperbarui ketika halaman atau artikel baru diterbitkan.

Ketentuan:
- Gunakan URL absolut dengan HTTPS.
- Masukkan hanya URL yang benar-benar tersedia dan dapat diakses.
- Jangan masukkan halaman 404, redirect, atau halaman noindex.
- Perbarui sitemap ketika konten berubah.
- Kirim sitemap melalui Google Search Console setelah website online.

---

## 8. Persyaratan Teknis

Teknologi:
- HTML5 untuk struktur.
- CSS3 untuk tampilan.
- Vanilla JavaScript untuk interaksi.
- JSON-LD untuk structured data.
- XML untuk sitemap.
- Google Fonts secara opsional.

Tidak menggunakan framework JavaScript pada versi awal. Website statis tidak membutuhkan database. Integrasi formulir yang menyimpan data memerlukan backend atau layanan pihak ketiga.

### Struktur Folder

```text
tas-kulit/
├── index.html
├── tentang.html
├── portofolio.html
├── blog.html
├── paket.html
├── contact.html
├── 404.html
├── blog/
│   ├── cara-memilih-tas-kulit.html
│   ├── cara-merawat-tas-kulit.html
│   └── jenis-material-kulit.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── logo/
├── robots.txt
├── sitemap.xml
├── manifest.webmanifest
└── README.md
```

---

## 9. Functional Requirements

| ID | Fitur | Prioritas |
|---|---|---|
| FR-01 | Navbar responsif | Tinggi |
| FR-02 | Logo menuju beranda | Tinggi |
| FR-03 | Hero section | Tinggi |
| FR-04 | Informasi brand | Tinggi |
| FR-05 | Filter portofolio | Tinggi |
| FR-06 | Blog dan detail artikel | Tinggi |
| FR-07 | Kategori paket produk | Tinggi |
| FR-08 | Form kontak dan validasi | Tinggi |
| FR-09 | Integrasi WhatsApp | Tinggi |
| FR-10 | FAQ | Tinggi |
| FR-11 | Metadata SEO | Tinggi |
| FR-12 | Structured data JSON-LD | Tinggi |
| FR-13 | robots.txt | Tinggi |
| FR-14 | sitemap.xml | Tinggi |
| FR-15 | Responsive layout | Tinggi |
| FR-16 | Lightbox gambar | Sedang |
| FR-17 | Scroll reveal | Sedang |
| FR-18 | Breadcrumb | Tinggi |

---

## 10. Non-Functional Requirements

- Website cepat dimuat dan ringan.
- Tampilan konsisten di seluruh halaman.
- Responsif pada desktop, tablet, dan smartphone.
- Navigasi dapat digunakan dengan keyboard.
- Kontras teks dan latar belakang mudah dibaca.
- Mendukung `prefers-reduced-motion`.
- Gambar dioptimalkan dan memiliki dimensi yang sesuai.
- Kode terstruktur dan mudah dipelihara.
- Tidak ada broken link atau gambar.
- Tidak ada error JavaScript yang mengganggu fungsi utama.

---

## 11. Acceptance Criteria

Website dinyatakan siap ketika:
1. Semua halaman utama tersedia.
2. Beranda dapat dibuka dengan mengeklik logo/nama brand.
3. Navbar tidak menampilkan menu Beranda.
4. Navigasi desktop dan mobile berfungsi.
5. Filter portofolio bekerja.
6. Setiap artikel memiliki halaman detail dan metadata sendiri.
7. Form kontak tervalidasi dan dapat membuka WhatsApp.
8. Nomor WhatsApp yang digunakan benar: `6282131087971`.
9. Setiap halaman memiliki title, description, dan canonical yang sesuai.
10. Structured data valid dan sesuai konten.
11. `robots.txt` tersedia di root.
12. `sitemap.xml` tersedia di root dan berisi URL produksi yang valid.
13. Tidak ada URL sitemap yang rusak.
14. Tampilan responsif dan tidak mengalami horizontal overflow.
15. Semua gambar penting memiliki alt text.
16. Tidak ada klaim produk, harga, testimoni, atau alamat fiktif.

---

## 12. Success Metrics

- Organic impressions dan clicks.
- Performa kata kunci “Tas Kulit” dan kata kunci pendukung.
- Jumlah klik tombol WhatsApp.
- Jumlah pertanyaan dan permintaan harga.
- Jumlah prospek dan transaksi.
- Core Web Vitals.
- Jumlah halaman valid yang terindeks.
- Performa konten di hasil pencarian dan pengalaman pencarian berbasis AI.

---

**END OF PRD.md**
