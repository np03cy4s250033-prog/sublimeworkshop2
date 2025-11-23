// Menu toggle
const menuButton = document.getElementById('menu-button');
const navLinks = document.getElementById('primary-nav');
menuButton.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.innerText = isOpen ? '✕' : '☰';
});

// Close menu when a link is clicked (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.innerText = '☰';
    }
  });
});

// Scroll progress indicator
const progress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (window.scrollY / total) * 100;
  progress.style.width = Math.max(0, Math.min(100, pct)) + '%';
});

// Simple contact form validation + mock submit
const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');
if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
      messageDiv.textContent = 'Please fill out the required fields.';
      messageDiv.style.color = 'salmon';
      return;
    }

    // Mock successful submission
    messageDiv.textContent = 'Thank you for your message! I will be in touch shortly.';
    messageDiv.style.color = 'lightgreen';
    contactForm.reset();
  });
}

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
