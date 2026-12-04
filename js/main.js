/**
 * Script Utama Website Leather House
 * Mengatur interaktivitas: navbar sticky, menu mobile, filter portofolio,
 * lightbox gambar, akordeon FAQ, dan pengiriman formulir ke WhatsApp.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Efek bayangan pada header saat halaman di-scroll
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    });
  }

  // 2. Toggle menu hamburger pada tampilan mobile
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 3. Filter kategori produk pada halaman Portofolio
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-filter');

        filterItems.forEach((item) => {
          const categories = (item.getAttribute('data-category') || '').split(' ');
          item.style.display = (target === 'all' || categories.includes(target)) ? '' : 'none';
        });
      });
    });
  }

  // 4. Lightbox untuk memperbesar pratinjau gambar produk/galeri
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const img = trigger.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = trigger.getAttribute('data-caption') || img.alt;
        lightbox.classList.add('open');
      });
    });

    const closeLightbox = () => lightbox.classList.remove('open');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // 5. Akordeon FAQ (Single-Open Accordion: hanya 1 terbuka dalam satu waktu)
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        const q = openItem.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Validasi form kontak & susun pesan otomatis ke WhatsApp
  const contactForm = document.getElementById('whatsapp-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('nama').value.trim();
      const wa = document.getElementById('wa').value.trim();
      const email = document.getElementById('email').value.trim();
      const kebutuhan = document.getElementById('kebutuhan').value;
      const pesan = document.getElementById('pesan').value.trim();

      if (!nama || !wa || !pesan) {
        alert('Mohon lengkapi nama, nomor WhatsApp, dan pesan Anda.');
        return;
      }

      const lines = [
        'Halo Leather House, saya ingin berkonsultasi:',
        `Nama: ${nama}`,
        `WhatsApp: ${wa}`,
        email ? `Email: ${email}` : null,
        `Kebutuhan: ${kebutuhan}`,
        `Pesan: ${pesan}`
      ].filter(Boolean);

      const url = `https://wa.me/6282131087971?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  // 7. Form tambah ulasan konsumen di halaman beranda
  const reviewForm = document.getElementById('review-form');
  const reviewsGrid = document.getElementById('reviews-grid');
  if (reviewForm && reviewsGrid) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('review-name').value.trim();
      const product = document.getElementById('review-product').value;
      const text = document.getElementById('review-text').value.trim();

      if (!name || !text) {
        alert('Mohon isi nama dan ulasan Anda.');
        return;
      }

      const card = document.createElement('article');
      card.className = 'value-card';
      card.style.textAlign = 'left';

      const quote = document.createElement('p');
      quote.style.fontStyle = 'italic';
      quote.style.marginBottom = '16px';
      quote.textContent = `“${text}”`;

      const author = document.createElement('h3');
      author.style.fontSize = '1.15rem';
      author.style.marginBottom = '4px';
      author.textContent = name;

      const prod = document.createElement('span');
      prod.style.fontSize = '0.84rem';
      prod.style.color = 'var(--muted)';
      prod.textContent = product;

      card.append(quote, author, prod);
      reviewsGrid.appendChild(card);
      reviewForm.reset();
    });
  }

  // 8. Floating WhatsApp Pop-up di pojok kanan bawah semua halaman
  if (!document.querySelector('.floating-wa')) {
    const waBtn = document.createElement('a');
    waBtn.href = 'https://wa.me/6282131087971?text=Halo%20Leather%20House,%20saya%20ingin%20berkonsultasi%20mengenai%20tas%20kulit.';
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.className = 'floating-wa';
    waBtn.setAttribute('aria-label', 'Konsultasi via WhatsApp');
    waBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span>Konsultasi WA</span>';
    document.body.appendChild(waBtn);
  }

  // 9. Animasi Scroll Reveal (muncul halus saat elemen masuk layar di semua halaman)
  const revealTargets = document.querySelectorAll('.value-card, .product-card, .gallery-item, .section-header, .faq-item, .split-media, .split-content, .info-card, .contact-form, .cta-banner, .article-featured-img');
  if (revealTargets.length && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => observer.observe(el));
  }

  // 10. Filter Kategori & Pencarian Artikel di Halaman Blog
  const blogFilterBtns = document.querySelectorAll('[data-blog-filter]');
  const blogCards = document.querySelectorAll('[data-blog-category]');
  const blogSearch = document.getElementById('blog-search');
  let activeBlogCat = 'all';

  const filterBlog = () => {
    const query = blogSearch ? blogSearch.value.trim().toLowerCase() : '';
    blogCards.forEach((card) => {
      const cat = card.getAttribute('data-blog-category') || '';
      const text = card.textContent.toLowerCase();
      const matchCat = activeBlogCat === 'all' || cat === activeBlogCat;
      const matchQuery = !query || text.includes(query);
      card.style.display = (matchCat && matchQuery) ? '' : 'none';
    });
  };

  if (blogFilterBtns.length && blogCards.length) {
    blogFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        blogFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeBlogCat = btn.getAttribute('data-blog-filter');
        filterBlog();
      });
    });
  }
  if (blogSearch && blogCards.length) {
    blogSearch.addEventListener('input', filterBlog);
  }

  // 11. Carousel Controls (Prev/Next)
  document.querySelectorAll('[data-carousel]').forEach((wrapper) => {
    const track = wrapper.querySelector('.carousel-track');
    const prev = wrapper.querySelector('[data-carousel-prev]');
    const next = wrapper.querySelector('[data-carousel-next]');
    if (!track) return;
    const step = () => Math.max(280, track.clientWidth * 0.75);
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  });

  // 12. Auto Table of Contents (Daftar Isi Otomatis dari H2 & H3 pada Artikel)
  const tocContainer = document.getElementById('auto-toc');
  const articleBody = document.querySelector('.article-body');
  if (tocContainer && articleBody) {
    const headings = articleBody.querySelectorAll('h2, h3');
    if (headings.length) {
      const list = document.createElement('ul');
      list.className = 'toc-list';
      headings.forEach((h, idx) => {
        if (!h.id) h.id = `bagian-${idx + 1}`;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${h.id}`;
        a.textContent = h.textContent;
        if (h.tagName === 'H3') a.className = 'toc-h3';
        li.appendChild(a);
        list.appendChild(li);
      });
      tocContainer.innerHTML = '<h4>Daftar Isi</h4>';
      tocContainer.appendChild(list);
    }
  }
});
