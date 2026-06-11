const contactForm = document.getElementById('contactForm');
const copyEmailButton = document.getElementById('copyEmail');
const copyFeedback = document.getElementById('copyFeedback');

const emailAddress = 'nedjoutresor@oxbiy.com';

const showError = (fieldId, message) => {
  const field = document.getElementById(fieldId);
  const error = document.querySelector(`[data-error-for="${fieldId}"]`);
  if (!field || !error) return;

  field.classList.add('field-invalid');
  error.textContent = message;
};

const clearError = (fieldId) => {
  const field = document.getElementById(fieldId);
  const error = document.querySelector(`[data-error-for="${fieldId}"]`);
  if (!field || !error) return;

  field.classList.remove('field-invalid');
  error.textContent = '';
};

const validateForm = () => {
  let isValid = true;

  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');

  if (!fullName || !email || !subject || !message) return false;

  ['fullName', 'email', 'subject', 'message'].forEach(clearError);

  if (fullName.value.trim().length < 2) {
    showError('fullName', 'Please enter your full name.');
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    showError('email', 'Please provide a valid email address.');
    isValid = false;
  }

  if (subject.value.trim().length < 4) {
    showError('subject', 'Subject should be at least 4 characters.');
    isValid = false;
  }

  if (message.value.trim().length < 12) {
    showError('message', 'Message should be at least 12 characters long.');
    isValid = false;
  }

  return isValid;
};

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    if (!validateForm()) {
      event.preventDefault();
    }
  });
}

if (copyEmailButton) {
  copyEmailButton.addEventListener('click', async () => {
    if (!copyFeedback) return;

    let copied = false;

    // Modern Clipboard API
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(emailAddress);
        copied = true;
      } catch (_) {
        // fall through to legacy method
      }
    }

    // Legacy fallback (execCommand)
    if (!copied) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = emailAddress;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        copied = true;
      } catch (_) {
        // clipboard entirely unavailable
      }
    }

    copyFeedback.textContent = copied
      ? 'Email copied to clipboard!'
      : 'Could not copy. Please copy manually: ' + emailAddress;

    // Auto-clear feedback after 3 seconds
    setTimeout(() => {
      copyFeedback.textContent = '';
    }, 3000);
  });
}
