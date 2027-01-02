export const limits = { name: 100, email: 254, message: 5000 } as const;

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared by the form and the API, so both apply the same rules. */
export function validateContact(input: unknown): { values: ContactMessage; errors: ContactErrors } {
  const fields = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const text = (key: string) => (typeof fields[key] === 'string' ? (fields[key] as string).trim() : '');

  const values = {
    // The name becomes part of the subject line, so control characters are removed.
    name: text('name').replace(/[\u0000-\u001f\u007f]+/g, ' '),
    email: text('email'),
    message: text('message'),
  };

  const errors: ContactErrors = {};
  if (!values.name) errors.name = 'Enter your name.';
  else if (values.name.length > limits.name) errors.name = `Use ${limits.name} characters or fewer.`;
  if (!emailPattern.test(values.email) || values.email.length > limits.email)
    errors.email = 'Enter an email address like name@example.com.';
  if (!values.message) errors.message = 'Write a message.';
  else if (values.message.length > limits.message) errors.message = `Use ${limits.message} characters or fewer.`;

  return { values, errors };
}

export function mailtoLink(to: string, values?: Partial<ContactMessage>) {
  if (!values?.message) return `mailto:${to}`;
  const subject = encodeURIComponent(`Portfolio message from ${values.name || 'a visitor'}`);
  return `mailto:${to}?subject=${subject}&body=${encodeURIComponent(values.message)}`;
}
