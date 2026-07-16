(function initContactForm(globalScope) {
  const fieldOrder = ['lastName', 'firstName', 'email', 'subject', 'message'];

  const requiredMessages = {
    lastName: 'Saisissez votre nom.',
    firstName: 'Saisissez votre prénom.',
    email: 'Saisissez votre adresse email.',
    subject: 'Choisissez un sujet.',
    message: 'Saisissez votre message.',
  };

  function validateContactData(data) {
    const errors = {};

    fieldOrder.forEach((fieldName) => {
      if (!String(data[fieldName] || '').trim()) {
        errors[fieldName] = requiredMessages[fieldName];
      }
    });

    const email = String(data.email || '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Saisissez une adresse email valide, par exemple nom@domaine.fr.';
    }

    return errors;
  }

  function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const summary = document.getElementById('error-summary');
    const summaryList = document.getElementById('error-summary-list');
    const successMessage = document.getElementById('form-success');

    function clearErrors() {
      fieldOrder.forEach((fieldName) => {
        const field = form.elements[fieldName];
        const error = document.getElementById(`${fieldName}-error`);
        field.setAttribute('aria-invalid', 'false');
        error.textContent = '';
      });

      summary.hidden = true;
      summaryList.replaceChildren();
      successMessage.hidden = true;
    }

    function showErrors(errors) {
      Object.entries(errors).forEach(([fieldName, message]) => {
        const field = form.elements[fieldName];
        const error = document.getElementById(`${fieldName}-error`);
        const item = document.createElement('li');
        const link = document.createElement('a');

        field.setAttribute('aria-invalid', 'true');
        error.textContent = message;
        link.href = `#${field.id}`;
        link.textContent = message;
        item.append(link);
        summaryList.append(item);
      });

      summary.hidden = false;
      summary.focus();
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const data = Object.fromEntries(new FormData(form).entries());
      const errors = validateContactData(data);

      if (Object.keys(errors).length > 0) {
        showErrors(errors);
        return;
      }

      form.reset();
      successMessage.hidden = false;
      successMessage.focus();
    });

    fieldOrder.forEach((fieldName) => {
      const field = form.elements[fieldName];
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') !== 'true') return;
        const error = document.getElementById(`${fieldName}-error`);
        field.setAttribute('aria-invalid', 'false');
        error.textContent = '';
      });
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateContactData };
  }

  if (globalScope && globalScope.document) {
    setupContactForm();
  }
})(typeof window !== 'undefined' ? window : undefined);
