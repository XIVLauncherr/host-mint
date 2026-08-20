document.addEventListener('DOMContentLoaded', () => {
  // Update copyright year
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navList = document.querySelector('.nav-list');

  if (menuBtn && navList) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', !isExpanded);
      navList.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
      if (!menuBtn.contains(event.target) && !navList.contains(event.target) && navList.classList.contains('active')) {
        navList.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Front-end static contact form feedback
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Inform user in static front-end mode
      formStatus.textContent = 'Thank you for your message. This static demonstration form does not transmit data over the network. Please reach us directly at support@hostmint.com.';
      formStatus.className = 'form-status-msg success';
      contactForm.reset();
    });
  }
});
