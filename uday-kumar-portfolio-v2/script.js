// Uday Kumar N. Portfolio Interactions
document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky header shadow
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link & scroll reveal
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const reveals = document.querySelectorAll('.reveal');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    },
    { threshold: 0 }
  );

  sections.forEach((sec) => navObserver.observe(sec));
  reveals.forEach((el) => revealObserver.observe(el));

  // Contact form validation + email delivery
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const appsScriptUrl = 'https://script.google.com/macros/s/AKfycbw8_JJTsZxR9iPIPrW-X8k6dlD1qi96g8M67sC_vcEbYdlDg8YGxSyp6aI8VNFRH6Z4/exec';
    let isSubmitting = false;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) {
        return;
      }

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      formFeedback.className = 'form-feedback';
      if (!name || !email || !message) {
        formFeedback.textContent = 'Please enter your full name, email address, and message.';
        formFeedback.classList.add('error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('error');
        return;
      }

      const originalButtonText = submitButton.textContent.trim();
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 30000);

      formFeedback.textContent = 'Sending your message...';
      formFeedback.className = 'form-feedback pending';
      isSubmitting = true;
      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';
      submitButton.classList.add('is-loading');
      contactForm.setAttribute('aria-busy', 'true');

      try {
        const response = await fetch(appsScriptUrl, {
          method: 'POST',
          mode: 'cors',
          headers: {
            Accept: 'application/json'
          },
          body: new URLSearchParams({
            name,
            email,
            subject,
            message
          }),
          signal: controller.signal
        });
        const responseText = (await response.text()).trim();
        let result = null;
        try {
          result = JSON.parse(responseText);
        } catch (error) {
          if (
            responseText &&
            !/^(error|exception)\b/i.test(responseText) &&
            !/^(success|ok|submitted|saved)\b/i.test(responseText)
          ) {
            throw new Error('The Apps Script returned an unrecognized response.');
          }
        }

        const statusValues = result
          ? [result.success, result.status, result.result]
          : [];
        const scriptError = result && (
          result.error ||
          statusValues.some((value) =>
            typeof value === 'string' && /^(false|error|failed)$/i.test(value.trim())
          ) ||
          result.success === false
        );
        if (!response.ok || scriptError || /^(error|exception)\b/i.test(responseText)) {
          const errorMessage = result && (
            (typeof result.error === 'string' && result.error) ||
            (typeof result.message === 'string' && result.message)
          );
          throw new Error(
            (typeof scriptError === 'string' && scriptError) ||
            errorMessage ||
            responseText ||
            'The Apps Script could not process your message.'
          );
        }

        const isSuccessValue = (value) =>
          value === true ||
          (typeof value === 'string' && /^(true|success|ok|submitted|saved)$/i.test(value.trim()));
        const messageConfirmsSuccess = result &&
          typeof result.message === 'string' &&
          /^(success|successfully|ok|submitted|saved)\b/i.test(result.message.trim());
        const confirmed = statusValues.some(isSuccessValue) || messageConfirmsSuccess;
        if (!confirmed && !/^(success|ok|submitted|saved)\b/i.test(responseText)) {
          throw new Error(
            (result && typeof result.message === 'string' && result.message) ||
            'The Apps Script did not confirm that your message was saved and emailed.'
          );
        }

        formFeedback.textContent = 'Thanks! Your message was saved and an email notification was sent.';
        formFeedback.className = 'form-feedback success';
        contactForm.reset();
      } catch (error) {
        console.error('Contact form submission failed:', error);
        const errorMessage = error instanceof Error
          ? error.message.replace(/^(error|exception)\s*:\s*/i, '')
          : 'Please try again later.';
        formFeedback.textContent = error.name === 'AbortError'
          ? 'The request timed out. Check your connection and try again.'
          : `We could not submit your message: ${errorMessage}`;
        formFeedback.className = 'form-feedback error';
      } finally {
        window.clearTimeout(timeoutId);
        isSubmitting = false;
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        submitButton.classList.remove('is-loading');
        contactForm.removeAttribute('aria-busy');
      }
    });
  }
});
