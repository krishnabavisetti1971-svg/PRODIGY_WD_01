// ===== FAQ Accordion =====
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('open');
      el.querySelector('.faq-toggle').textContent = '+';
    });
    if (!isOpen) {
      item.classList.add('open');
      item.querySelector('.faq-toggle').textContent = '−';
    }
  });
});

// ===== Testimonial slider (simple highlight cycle for extra cards could go here) =====
const testiTrack = document.getElementById('testiTrack');
const prevBtn = document.getElementById('testiPrev');
const nextBtn = document.getElementById('testiNext');

if (testiTrack && prevBtn && nextBtn) {
  const scrollAmount = 340;
  nextBtn.addEventListener('click', () => {
    testiTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
  prevBtn.addEventListener('click', () => {
    testiTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
}

// ===== Mobile menu toggle =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    menuToggle.classList.toggle('active');
  });
}

// ===== Newsletter form =====
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const button = newsletterForm.querySelector('button');
    const original = button.textContent;
    button.textContent = 'Subscribed ✓';
    input.value = '';
    setTimeout(() => { button.textContent = original; }, 2000);
  });
}

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.feature-card, .stat, .testi-card, .split-text, .split-visual');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});