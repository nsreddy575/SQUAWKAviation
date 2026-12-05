const WHATSAPP_NUMBER = '919000364697';

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const modal = document.getElementById('enquiryModal');
const enquiryForm = document.getElementById('enquiryForm');

function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => modal.querySelector('input')?.focus(), 100);
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.whatsapp-trigger').forEach(button => {
  button.addEventListener('click', openModal);
});

document.querySelector('.modal-close').addEventListener('click', closeModal);
document.querySelector('.modal-backdrop').addEventListener('click', closeModal);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});

enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!enquiryForm.checkValidity()) {
    enquiryForm.reportValidity();
    return;
  }

  const data = new FormData(enquiryForm);
  const message = [
    'Hello, I would like to enquire about an aviation career.',
    '',
    `Name: ${data.get('name')}`,
    `Mobile / WhatsApp: ${data.get('mobile')}`,
    `Email: ${data.get('email') || 'Not provided'}`,
    `City / State: ${data.get('location') || 'Not provided'}`,
    `Course: ${data.get('course')}`,
    `Preferred Location: ${data.get('locationPreference')}`,
    `Qualification: ${data.get('qualification') || 'Not provided'}`,
    `Preferred Time: ${data.get('time')}`,
    `Message: ${data.get('message') || 'No additional message'}`
  ].join('\n');

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
