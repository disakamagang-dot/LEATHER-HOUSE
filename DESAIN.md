# DESAIN.md
# WEBSITE DESIGN SPECIFICATION
## TAS KULIT

**Versi:** 1.0  
**Design style:** Premium, Elegant, Minimalist  
**Color theme:** Semi Brown / Leather Brown  
**Typography:** Modern Luxury  
**Teknologi:** HTML5, CSS3, Vanilla JavaScript

---

## 1. Design Direction

Konsep desain mengusung tema **Premium Leather Goods** dengan inspirasi brand fashion kulit premium, produk handmade, craftsmanship, dan editorial fashion photography.

Karakter visual:
- Hangat dan elegan.
- Premium dan profesional.
- Minimalis, tidak ramai.
- Foto produk menjadi fokus utama.
- Whitespace cukup luas.
- Komposisi editorial dan konsisten.

Hindari warna mencolok, efek berlebihan, dan ornamen yang mengalihkan perhatian dari produk.

---

## 2. Color Palette

| Warna | Hex | Penggunaan |
|---|---|---|
| Dark Brown | `#4B3024` | Footer, heading, elemen gelap |
| Leather Brown | `#8B6248` | Warna utama dan tombol |
| Caramel | `#B98255` | Aksen |
| Tan | `#C49A75` | Highlight |
| Beige | `#F3E8DA` | Latar section |
| Cream | `#FAF7F2` | Background utama |
| White | `#FFFFFF` | Card dan area konten |
| Dark Text | `#30251F` | Teks utama |
| Muted | `#81756D` | Teks sekunder |
| Border | `#E9DED2` | Garis pembatas |

### CSS Variables

```css
:root {
  --primary: #8B6248;
  --primary-dark: #4B3024;
  --accent: #B98255;
  --tan: #C49A75;

  --beige: #F3E8DA;
  --cream: #FAF7F2;
  --white: #FFFFFF;

  --text: #30251F;
  --muted: #81756D;
  --border: #E9DED2;

  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;

  --shadow: 0 12px 35px rgba(75, 48, 36, 0.09);
}
```

Pastikan kontras teks dan background memenuhi kebutuhan keterbacaan, terutama untuk teks kecil dan tombol.

---

## 3. Typography

Font heading:
- Cormorant Garamond.

Font body:
- Plus Jakarta Sans.

Alternatif:
- Playfair Display untuk heading.
- Lato untuk body.

Pengaturan:
- Hero heading: serif, bold atau semibold.
- Section heading: serif, semibold.
- Body: sans-serif, regular.
- Navigation: sans-serif, medium.
- Button: sans-serif, semibold.

Contoh Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<link
  href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
>
```

Sediakan fallback system fonts jika Google Fonts gagal dimuat.

---

## 4. Header dan Navigation

### Layout
- Background cream atau putih.
- Posisi sticky di bagian atas.
- Logo/nama brand di kiri.
- Menu navigasi di tengah atau kanan.
- CTA WhatsApp di sisi kanan.

### Menu
- Tentang.
- Portofolio.
- Blog.
- Paket.
- Contact.

### Ketentuan
- Tidak menampilkan menu “Beranda”.
- Logo atau nama brand mengarah ke `index.html`.
- Navbar sticky saat halaman di-scroll.
- Mobile menggunakan hamburger menu.
- Menu aktif memiliki indikator visual.
- Tautan memiliki hover dan focus state.
- Gunakan label aksesibel untuk tombol hamburger.

Nama brand sementara: **LEATHER HOUSE**. Ganti dengan nama bisnis final sebelum publikasi.

---

## 5. Beranda (`index.html`)

### 5.1 Hero Section
Layout dua kolom pada desktop:
- Kolom kiri: eyebrow, headline, deskripsi, CTA.
- Kolom kanan: foto tas kulit premium.

Eyebrow:
`PREMIUM LEATHER COLLECTION`

Headline:
**“Tas Kulit dengan Karakter Elegan dan Kualitas yang Berkelas”**

Deskripsi:
“Temukan koleksi tas kulit dengan desain timeless dan tampilan elegan untuk menemani aktivitas Anda.”

CTA:
- Jelajahi Koleksi.
- Konsultasi WhatsApp.

Visual:
- Tas kulit cokelat sebagai fokus.
- Background beige atau cream.
- Lighting hangat.
- Bayangan natural.
- Dekorasi minimal.

### 5.2 Brand Value
Empat nilai brand:
- Premium Design.
- Quality Materials.
- Timeless Style.
- Elegant Details.

Gunakan ikon sederhana. Klaim harus sesuai fakta produk.

### 5.3 Featured Collection
Judul:
`Discover Our Collection`

Kategori:
- Leather Tote Bag.
- Leather Sling Bag.
- Leather Work Bag.
- Leather Wallet.

Layout:
- Desktop: 3–4 kolom sesuai lebar konten.
- Tablet: 2 kolom.
- Mobile: 2 kolom jika tetap nyaman dibaca.

Setiap card berisi:
- Foto produk.
- Nama produk.
- Deskripsi singkat.
- Harga jika tersedia.
- CTA detail atau konsultasi.

### 5.4 About Preview
Layout foto dan teks dua kolom.

Headline:
`Crafted with Character`

Isi:
- Filosofi brand.
- Cerita singkat bisnis.
- Informasi material atau pengerjaan yang faktual.

CTA:
`Kenali Brand Kami`.

### 5.5 Portfolio Preview
Judul:
`Leather Craftsmanship`

Tampilkan 4–6 foto produk atau detail pengerjaan:
- Tampilan keseluruhan produk.
- Detail tekstur.
- Jahitan.
- Kompartemen.
- Dokumentasi proses jika tersedia.

### 5.6 Testimonial
Gunakan ulasan pelanggan asli dengan izin yang sesuai.

Tampilkan:
- Nama atau inisial pelanggan sesuai izin.
- Isi ulasan.
- Produk yang dibeli jika relevan.
- Tanggal jika tersedia.

Jangan membuat testimoni fiktif.

### 5.7 CTA Section
Background dark brown.

Headline:
`Find Your Timeless Leather Companion`

Deskripsi:
“Temukan koleksi tas kulit yang sesuai dengan gaya dan kebutuhan Anda.”

CTA:
`Konsultasi Sekarang`.

---

## 6. Tentang (`tentang.html`)

Hero:
`More Than Just a Leather Bag`

Section:
1. Brand Story.
2. Our Philosophy.
3. Material & Quality.
4. Craftsmanship.
5. Vision & Mission.
6. CTA WhatsApp.

Layout:
- Foto brand atau produk.
- Deskripsi perusahaan.
- Section bergantian dengan background cream dan beige.
- Foto detail sebagai pendukung.

Hindari klaim tentang bahan, asal material, proses handmade, atau garansi yang belum dapat dibuktikan.

---

## 7. Portofolio (`portofolio.html`)

Judul:
`Our Leather Collection`

Deskripsi:
“Jelajahi koleksi tas kulit dengan beragam desain, karakter, dan inspirasi.”

Filter kategori:
- All.
- Tote Bag.
- Sling Bag.
- Work Bag.
- Backpack.
- Wallet.
- Custom.

Layout:
- Desktop: 3 kolom.
- Tablet: 2 kolom.
- Mobile: 1–2 kolom sesuai ruang.

Fitur:
- Filter kategori dengan JavaScript.
- Hover image zoom yang halus.
- Lightbox.
- Nama produk.
- Deskripsi singkat.
- CTA WhatsApp.

Setiap gambar harus memiliki alt text yang menjelaskan isi gambar, bukan sekadar mengulang kata kunci.

---

## 8. Blog (`blog.html`)

Judul:
`Leather Journal`

Subjudul:
“Informasi, inspirasi, dan panduan seputar tas kulit.”

Layout:
- Featured article.
- Grid artikel.
- Kategori.
- Tanggal publikasi.
- Thumbnail.
- Judul dan ringkasan.
- Link baca selengkapnya.

### Halaman Detail Artikel
Setiap artikel memiliki:
- Satu H1.
- Nama penulis atau brand.
- Tanggal publikasi dan pembaruan jika relevan.
- Isi dengan heading terstruktur.
- Daftar isi jika artikel panjang.
- Gambar dengan alt text.
- FAQ jika relevan.
- Artikel terkait.
- Breadcrumb.

Gunakan Article JSON-LD hanya dengan data yang benar-benar terlihat dan sesuai halaman.

---

## 9. Paket (`paket.html`)

Judul:
`Find Your Perfect Collection`

Deskripsi:
“Pilih koleksi tas kulit yang sesuai dengan karakter dan kebutuhan Anda.”

### Essential Collection
- Model minimalis.
- Desain sederhana.
- Untuk aktivitas harian.

### Classic Collection
- Model elegan.
- Desain timeless.
- Untuk aktivitas kerja dan formal.

### Premium Collection
- Koleksi lebih eksklusif.
- Detail desain dan spesifikasi dijelaskan secara faktual.
- Cocok untuk hadiah atau kebutuhan khusus.

### Custom Collection
- Konsultasi model.
- Pilihan desain.
- Penyesuaian spesifikasi jika layanan tersedia.
- Konsultasi harga.

### Visual Design
- Card putih.
- Border beige.
- Aksen leather brown.
- Rounded corner.
- Shadow lembut.
- Hover elevation ringan.
- Tombol konsultasi.

Gunakan harga aktual jika tersedia. Jika belum, tampilkan “Hubungi Kami”.

---

## 10. Contact (`contact.html`)

Judul:
`Let's Talk About Your Leather Collection`

Layout dua kolom.

### Kolom Informasi
- WhatsApp.
- Email bisnis.
- Alamat bisnis.
- Jam operasional.

Email, alamat, dan jam operasional diisi setelah data resmi tersedia.

### Kolom Form
Field:
- Nama.
- Nomor telepon.
- Email.
- Pilihan produk.
- Pesan.

Nomor WhatsApp:
`6282131087971`

Link:
`https://wa.me/6282131087971`

Contoh pesan otomatis:
“Halo, saya tertarik dengan koleksi tas kulit Anda. Saya ingin mengetahui informasi produk, harga, dan pilihan koleksi yang tersedia.”

Form:
- Validasi field wajib.
- Validasi format email jika diisi.
- Susun pesan WhatsApp dari input pengguna.
- Buka WhatsApp melalui link.
- Beri tahu pengguna bahwa pesan perlu dikirim dari aplikasi WhatsApp.

---

## 11. Footer

Background:
`#4B3024`

Kolom:
1. Logo dan deskripsi brand.
2. Navigasi website.
3. Kategori produk.
4. Informasi kontak.

Footer bottom:
`Copyright © 2026 Leather House. All Rights Reserved.`

Tambahkan tautan Privacy Policy dan Terms & Conditions jika halaman tersebut sudah tersedia.

---

## 12. Floating WhatsApp Button

Posisi:
- Fixed bottom-right.
- Jarak sekitar 24px dari sisi kanan dan bawah.

Style:
- Ikon WhatsApp.
- Background hijau WhatsApp.
- Bentuk lingkaran atau pill.
- Shadow.
- Hover state.
- Accessible label.

Link:
`https://wa.me/6282131087971`

Tampilkan di seluruh halaman.

---

## 13. Responsive Design

Breakpoints awal:
- Desktop: min-width 1024px.
- Tablet: 768px–1023px.
- Mobile: max-width 767px.

### Desktop
- Navbar horizontal.
- Hero dua kolom.
- Grid produk 3–4 kolom.

### Tablet
- Grid 2 kolom.
- Hero lebih ringkas.
- Spacing disesuaikan.

### Mobile
- Hamburger navigation.
- Hero satu kolom.
- Grid 1–2 kolom sesuai lebar.
- Form full width.
- Tombol mudah disentuh.
- Ukuran heading responsif.
- Tidak ada horizontal overflow.

---

## 14. Animations dan Interactions

Gunakan animasi secukupnya:
- Smooth scrolling.
- Fade-up saat section terlihat.
- Image zoom ringan.
- Hover card.
- Transisi navbar.
- Lightbox transition.
- FAQ accordion.

Gunakan Intersection Observer untuk scroll reveal. Hormati `prefers-reduced-motion` dan pastikan konten tetap terlihat jika JavaScript tidak berjalan.

---

## 15. Image Direction

Gaya foto:
- Warm lighting.
- Tekstur kulit terlihat jelas.
- Palet cokelat dan beige.
- Editorial product photography.
- Background minimalis.
- Bayangan natural.

Jenis foto:
1. Brown leather tote bag.
2. Leather briefcase.
3. Leather sling bag.
4. Leather wallet.
5. Close-up leather texture.
6. Leather stitching detail.
7. Proses pembuatan jika benar-benar dilakukan.
8. Packaging produk jika tersedia.

Gunakan foto produk asli ketika tersedia. Placeholder harus diganti sebelum website dipublikasikan.

---

## 16. SEO, AEO, dan GEO Design

### SEO
- HTML semantik.
- Unique title dan meta description.
- Canonical URL.
- Heading hierarchy.
- Image alt text.
- Internal links.
- Breadcrumb.
- Open Graph.
- Structured data JSON-LD.
- XML sitemap.
- robots.txt.
- Optimasi gambar.
- Mobile-friendly layout.
- Core Web Vitals.

### AEO
- FAQ yang relevan.
- Pertanyaan sebagai heading.
- Jawaban langsung dan ringkas.
- Penjelasan pendukung yang faktual.
- Structured data sesuai konten yang terlihat.

### GEO
- Identitas brand konsisten.
- Profil bisnis faktual.
- Informasi produk spesifik.
- Konten orisinal dan bermanfaat.
- Informasi kontak konsisten.
- Structured data akurat.
- Sumber kredibel untuk artikel edukasi.

---

## 17. JavaScript Features

File: `js/script.js`

Fungsi:
1. Mobile navbar toggle.
2. Sticky header state.
3. Active navigation.
4. Portfolio filtering.
5. Image lightbox.
6. Scroll reveal.
7. WhatsApp redirect.
8. Form validation.
9. Dynamic WhatsApp message.
10. Back to top.
11. FAQ accordion.

Gunakan Vanilla JavaScript tanpa framework.

Pastikan setiap tombol memiliki fungsi nyata dan setiap interaksi dapat digunakan dengan keyboard jika relevan.

---

## 18. Final Design Goals

Website harus mencerminkan bisnis tas kulit yang elegan, premium, dan terpercaya.

Prioritas:
1. Produk menjadi fokus visual.
2. Warna cokelat menyatu dengan identitas tas kulit.
3. Navigasi sederhana dan jelas.
4. Informasi produk faktual.
5. CTA WhatsApp mudah ditemukan.
6. SEO, AEO, dan GEO diterapkan dengan benar.
7. Website cepat dan responsif.
8. Seluruh halaman konsisten secara visual.

---

**END OF DESAIN.md**
