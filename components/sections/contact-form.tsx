'use client';

import { useEffect, useRef, useState } from 'react';
import { limits, mailtoLink, validateContact, type ContactErrors, type ContactMessage } from '@/lib/contact';

interface ContactFormProps {
  email: string;
  /** False when no email service is configured. The form then opens the visitor's own email app. */
  canSend: boolean;
}

type Status = { kind: 'idle' | 'sending' | 'sent' } | { kind: 'failed'; message: string };

const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name', type: 'text' },
  { name: 'email', label: 'Email', autoComplete: 'email', type: 'email' },
] as const;

const inputClass =
  'w-full bg-transparent py-4 text-lg outline-offset-0 aria-invalid:bg-white';

export function ContactForm({ email, canSend }: ContactFormProps) {
  const form = useRef<HTMLFormElement>(null);
  const openedAt = useRef(0);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [draft, setDraft] = useState<ContactMessage>();

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  function showErrors(next: ContactErrors) {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === 'sending') return;

    const data = Object.fromEntries(new FormData(event.currentTarget));
    const { values, errors: found } = validateContact(data);
    showErrors(found);
    setDraft(values);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: 'idle' });
      return;
    }

    if (!canSend) {
      window.location.href = mailtoLink(email, values);
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: data.website, elapsed: Date.now() - openedAt.current }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.success) {
        form.current?.reset();
        setStatus({ kind: 'sent' });
        return;
      }
      if (result.fields) showErrors(result.fields);
      setStatus({ kind: 'failed', message: result.error ?? 'The message was not sent.' });
    } catch {
      setStatus({ kind: 'failed', message: 'The message was not sent. Check your connection.' });
    }
  }

  function errorFor(name: keyof ContactMessage) {
    return errors[name] ? (
      <p id={`${name}-error`} className="pb-3 text-sm font-medium text-[#a3260f] sm:col-start-2">
        {errors[name]}
      </p>
    ) : null;
  }

  const rowClass = 'grid border-b border-dashed border-line sm:grid-cols-[8rem_1fr]';
  const labelClass = 'pt-4 text-muted sm:py-4 sm:text-lg';

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="border-t border-dashed border-line">
      {fields.map((field) => (
        <div key={field.name} className={rowClass}>
          <label htmlFor={field.name} className={labelClass}>
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            maxLength={limits[field.name]}
            required
            aria-invalid={Boolean(errors[field.name])}
            aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
            className={inputClass}
          />
          {errorFor(field.name)}
        </div>
      ))}
      <div className={rowClass}>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={limits.message}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${inputClass} resize-y`}
        />
        {errorFor('message')}
      </div>
      {/* Hidden from people; automated senders tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[999rem]">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          aria-disabled={status.kind === 'sending'}
          className="rounded-md bg-peacock px-6 py-3.5 font-medium text-white transition-colors hover:bg-ink"
        >
          {!canSend ? 'Write in your email app' : status.kind === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" className="max-w-[48ch]">
          {status.kind === 'sent' && 'Message sent. Thank you for writing.'}
          {status.kind === 'failed' && (
            <>
              {status.message}{' '}
              <a href={mailtoLink(email, draft)} className="dashed-link font-medium">
                Send it by email instead
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
