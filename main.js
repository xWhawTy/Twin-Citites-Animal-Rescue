document.addEventListener('DOMContentLoaded', () => {

  // ===== HAMBURGER MENU =====
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // ===== FORM VALIDATION =====
  const form = document.querySelector('form');
  const message = document.querySelector('.form-message');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fields = form.querySelectorAll('[required]');
      let valid = true;

      fields.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#c0392b';
          valid = false;
        } else if (field.type === 'email' && !field.checkValidity()) {
          field.style.borderColor = '#c0392b';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (valid) {
        message.textContent = "Thank you! We'll be in touch soon.";
        message.style.color = '#2d6a4f';
        form.reset();
      } else {
        message.textContent = 'Please fill in all required fields.';
        message.style.color = '#c0392b';
      }
    });

    // Clear error styling as user types
    form.querySelectorAll('input').forEach(field => {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
        message.textContent = '';
      });
    });
  }

});   