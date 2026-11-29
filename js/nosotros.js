/* ============================================
   Erotic Lencería — nosotros.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initStoryReveal();
});

function initStoryReveal() {
  const items = document.querySelectorAll('.story-card, .pillar');
  if (!items.length || !('IntersectionObserver' in window)) return;

  items.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}