(() => {
  'use strict';

  /* =============== Header: viền khi cuộn =============== */
  const header = document.getElementById('siteHeader');

  if (header) {
    const syncScrolled = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    syncScrolled();
    window.addEventListener('scroll', syncScrolled, { passive: true });
  }

  /* =============== Menu trên điện thoại =============== */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const setMenuOpen = (open) => {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    navMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    });
  }

  /* =============== Link Zalo (chống bot quét số) =============== */
  document.querySelectorAll('a[data-zalo]').forEach((a) => {
    a.href = 'https://zalo.me/' + a.dataset.zalo.split('').reverse().join('');
  });

  /* =============== Hiện dần khi cuộn =============== */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Mở trang bằng link có #mục: hiện mục đó ngay, không chờ animation
  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && target.classList.contains('reveal')) target.classList.add('is-visible');
  }

  /* =============== Đánh dấu mục đang xem trên menu =============== */
  const navLinks = [...document.querySelectorAll('.nav__link[href^="#"]')];
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            if (active) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => sectionObserver.observe(section));
    // Quay lại hero thì bỏ đánh dấu
    const hero = document.getElementById('top');
    if (hero) sectionObserver.observe(hero);
  }
})();
