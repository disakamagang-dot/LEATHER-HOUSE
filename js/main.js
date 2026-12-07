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

  // 2. Toggle menu hamburger pada tampilan mobile & tutup otomatis saat memilih menu / klik di luar
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Filter kategori produk pada halaman Portofolio (+ toggle mobile)
  const filterToggle = document.querySelector('.portfolio-filter-toggle');
  const filterBar = document.querySelector('.filter-bar');
  if (filterToggle && filterBar) {
    filterToggle.addEventListener('click', () => {
      const isOpen = filterBar.classList.toggle('open');
      filterToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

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

        if (filterBar && filterToggle) {
          filterBar.classList.remove('open');
          filterToggle.setAttribute('aria-expanded', 'false');
        }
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

  // 5. Akordeon FAQ (Single-Open Accordion: hanya satu terbuka dalam satu waktu)
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        const q = openItem.querySelector('.faq-question');
        if (q) {
          q.setAttribute('aria-expanded', 'false');
          const icon = q.querySelector('span');
          if (icon) icon.textContent = '+';
        }
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        const icon = btn.querySelector('span');
        if (icon) icon.textContent = '−';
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

  // 7. Daftar Isi Otomatis (Table of Contents) untuk halaman artikel
  const articleBody = document.querySelector('.article-body');
  const articleSidebar = document.querySelector('.article-sidebar');
  if (articleBody && articleSidebar) {
    const headings = articleBody.querySelectorAll('h2, h3');
    if (headings.length) {
      const tocBox = document.createElement('div');
      tocBox.className = 'toc-box';
      const tocTitle = document.createElement('h4');
      tocTitle.textContent = 'Daftar Isi Artikel';
      const tocList = document.createElement('ul');
      tocList.className = 'toc-list';

      headings.forEach((h, idx) => {
        if (!h.id) h.id = `bagian-${idx + 1}`;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${h.id}`;
        a.textContent = h.textContent;
        if (h.tagName === 'H3') a.className = 'toc-h3';
        li.appendChild(a);
        tocList.appendChild(li);
      });

      tocBox.append(tocTitle, tocList);
      articleSidebar.appendChild(tocBox);

      // Highlight bagian Daftar Isi yang sedang dibaca
      if ('IntersectionObserver' in window) {
        const tocLinks = tocList.querySelectorAll('a');
        const headingObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              tocLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
              });
            }
          });
        }, { rootMargin: '-20% 0px -70% 0px' });
        headings.forEach((h) => headingObserver.observe(h));
      }
    }
  }

  // 8. Floating WhatsApp Pop-up di pojok kanan bawah (kecuali halaman artikel yang sudah memiliki CTA sidebar)
  if (!document.querySelector('.floating-wa') && !document.querySelector('.article-cta-box')) {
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

  // 11. Navigasi Tombol Slider Ulasan Pelanggan
  const reviewsSlider = document.getElementById('reviews-grid');
  const revPrev = document.getElementById('reviews-prev');
  const revNext = document.getElementById('reviews-next');
  if (reviewsSlider && revPrev && revNext) {
    revPrev.addEventListener('click', () => {
      reviewsSlider.scrollBy({ left: -300, behavior: 'smooth' });
    });
    revNext.addEventListener('click', () => {
      reviewsSlider.scrollBy({ left: 300, behavior: 'smooth' });
    });
  }
});
