const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('show');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Send contact form messages to the portfolio owner's email using FormSubmit.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const submitButton = document.getElementById('contact-submit');
  const statusMessage = document.getElementById('form-status');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    statusMessage.textContent = '';
    statusMessage.classList.remove('error');

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });
      const result = await response.json();

      if (response.ok && (result.success === 'true' || result.success === true)) {
        statusMessage.textContent = 'Thank you! Your message has been sent successfully.';
        contactForm.reset();
      } else {
        throw new Error(result.message || 'Message could not be sent.');
      }
    } catch (error) {
      statusMessage.textContent = 'Sorry, your message could not be sent. Please email karthickvijayendiran@gmail.com directly.';
      statusMessage.classList.add('error');
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send Message <span>↗</span>';
    }
  });
}
