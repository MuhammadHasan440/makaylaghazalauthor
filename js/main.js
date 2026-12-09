/* ==========================================================================
   THE UNGOBLIN — MAIN INTERACTIVITY & NAVIGATION
   ========================================================================== */

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const scrollTopBtn = document.querySelector('.scroll-top-btn');

    /* 1. Sticky Header & Scroll-to-Top Visibility */
    const onScroll = () => {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle('scrolled', y > 30);
      }
      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', y > 400);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* 2. Mobile Navigation Drawer */
    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.innerHTML = isOpen
          ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
          : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      });

      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        });
      });
    }

    /* 3. Waitlist & Contact Form Validation (Backend-ready) */
    const handleForm = (formId, feedbackId, successText) => {
      const form = document.getElementById(formId);
      const feedback = document.getElementById(feedbackId);
      if (!form || !feedback) return;

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        feedback.className = 'form-feedback';
        feedback.textContent = '';

        const inputs = Array.from(form.querySelectorAll('[required]'));
        let valid = true;

        for (const input of inputs) {
          const val = input.value.trim();
          if (!val) {
            valid = false;
            input.focus();
            break;
          }
          if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            valid = false;
            input.focus();
            break;
          }
        }

        if (!valid) {
          feedback.classList.add('error');
          feedback.textContent = 'Please complete all required fields with a valid email address.';
          return;
        }

        // Note: No backend or mailing-list endpoint is connected yet.
        // Replace this block with fetch(form.action, { method: 'POST', body: new FormData(form) })
        // when connecting a real mailing-list or contact service.
        feedback.classList.add('success');
        feedback.textContent = successText;
        form.reset();
      });
    };

    handleForm(
      'waitlist-form',
      'waitlist-feedback',
      'Thank you! Your details are validated. Connect a mailing-list service endpoint to store waitlist signups.'
    );

    handleForm(
      'contact-form',
      'contact-feedback',
      'Thank you for your message! Connect a form endpoint to deliver messages directly.'
    );
  });
})();
