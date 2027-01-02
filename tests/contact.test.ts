import assert from 'node:assert/strict';
import test from 'node:test';
import { limits, mailtoLink, validateContact } from '../lib/contact.ts';

const valid = { name: 'Asha Rao', email: 'asha@example.com', message: 'Hello' };

test('accepts a complete message and trims it', () => {
  const { values, errors } = validateContact({ ...valid, name: '  Asha Rao ' });
  assert.deepEqual(errors, {});
  assert.equal(values.name, 'Asha Rao');
});

test('reports every missing or malformed field', () => {
  assert.deepEqual(Object.keys(validateContact(null).errors), ['name', 'email', 'message']);
  assert.ok(validateContact({ ...valid, email: 'asha@example' }).errors.email);
  assert.ok(validateContact({ ...valid, message: 'x'.repeat(limits.message + 1) }).errors.message);
  assert.ok(validateContact({ ...valid, name: { toString: 'x' } }).errors.name);
});

test('keeps line breaks out of the name, which is used in the subject', () => {
  assert.equal(validateContact({ ...valid, name: 'A\r\nBcc: b@example.com' }).values.name, 'A Bcc: b@example.com');
});

test('encodes a draft into the email link', () => {
  assert.equal(mailtoLink('a@b.co'), 'mailto:a@b.co');
  assert.match(mailtoLink('a@b.co', { ...valid, message: 'x&y' }), /body=x%26y$/);
});
