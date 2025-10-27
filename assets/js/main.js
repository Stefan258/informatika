// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Scroll to top button
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) toTop.classList.add('is-visible');
    else toTop.classList.remove('is-visible');
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Projects filtering (projekty.html)
const filterBtns = document.querySelectorAll('.filter-btn');
const projectList = document.getElementById('projectList');
if (filterBtns.length && projectList) {
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const target = btn.dataset.filter;
    projectList.querySelectorAll('.card').forEach(card => {
      const show = target === 'all' || card.dataset.category === target;
      card.style.display = show ? '' : 'none';
    });
  }));
}

// Basic client-side form guard (prevent empty submit)
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', (e) => {
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(el => {
      if ((el.type === 'checkbox' && !el.checked) || (el.value || '').trim() === '') valid = false;
    });
    if (!valid) {
      e.preventDefault();
      alert('Vyplňte prosím všetky povinné polia a potvrďte GDPR.');
    }
  });
}
