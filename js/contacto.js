/* ============================================
   Erotic Lencería — contacto.js
   ============================================ */

const CONTACT_WA_NUMBER = '573132470756';

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('contactFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const topic = form.topic.value.trim();
    const message = form.message.value.trim();

    if (!name || !message) {
      feedback.style.color = '#ff2a85';
      feedback.textContent = 'Por favor completa tu nombre y el mensaje antes de continuar.';
      return;
    }

    feedback.style.color = '#d4af37';
    feedback.textContent = 'Abriendo WhatsApp con tu mensaje listo...';

    const text = [
      'Hola Erotic Lencería, tengo una consulta:',
      `Nombre: ${name}`,
      `Motivo: ${topic}`,
      `Mensaje: ${message}`,
    ].join('\n');

    const url = `https://wa.me/${CONTACT_WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
  });
}