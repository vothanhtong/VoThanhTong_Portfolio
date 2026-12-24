(() => {
  'use strict';

  /* =============== Bộ lọc =============== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      const filterValue = btn.dataset.filter;
      certCards.forEach((card) => {
        const match = filterValue === 'all' || filterValue === card.dataset.category;
        card.hidden = !match;
        if (match) {
          // Gỡ rồi gắn lại class để animation chạy lại mỗi lần lọc
          card.classList.remove('is-entering');
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      });
    });
  });

  /* =============== Cửa sổ xem nhanh =============== */
  const modal = document.getElementById('certModal');
  if (!modal) return;

  const modalTitle = document.getElementById('certModalTitle');
  const modalBody = document.getElementById('certModalBody');
  const modalDirectLink = document.getElementById('modalDirectLink');
  const modalClose = document.getElementById('certModalClose');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  let lastFocused = null;

  const openModal = (title, type, src) => {
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalDirectLink.href = src;

    const el = document.createElement(type === 'pdf' ? 'iframe' : 'img');
    el.src = src;
    if (type === 'pdf') el.title = title;
    else el.alt = title;
    modalBody.replaceChildren(el);

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modalBody.replaceChildren();
    document.body.style.overflow = '';
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  };

  document.querySelectorAll('.btn-preview-cert').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.title, btn.dataset.type, btn.dataset.src);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Giữ phím Tab trong cửa sổ khi đang mở
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusables = [...modal.querySelectorAll('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])')];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
})();
