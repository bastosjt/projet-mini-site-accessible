const test = require('node:test');
const assert = require('node:assert/strict');

const { validateContactData } = require('../assets/js/contact-form.js');

test('signale tous les champs obligatoires laissés vides', () => {
  const errors = validateContactData({
    lastName: '',
    firstName: '',
    email: '',
    subject: '',
    message: '',
  });

  assert.deepEqual(Object.keys(errors), [
    'lastName',
    'firstName',
    'email',
    'subject',
    'message',
  ]);
});

test('refuse une adresse email invalide', () => {
  const errors = validateContactData({
    lastName: 'Benguigui',
    firstName: 'Avidan',
    email: 'adresse-invalide',
    subject: 'audit',
    message: 'Bonjour, je souhaite obtenir des informations.',
  });

  assert.equal(errors.email, 'Saisissez une adresse email valide, par exemple nom@domaine.fr.');
});

test('accepte un formulaire correctement rempli', () => {
  const errors = validateContactData({
    lastName: 'Jamet',
    firstName: 'Bastien',
    email: 'bastien@example.com',
    subject: 'formation',
    message: 'Bonjour, je souhaite obtenir des informations.',
  });

  assert.deepEqual(errors, {});
});
