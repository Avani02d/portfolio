import { Resend } from 'resend';
import { profile } from '@/data/profile';
import { validateContact } from '@/lib/contact';
import { isRateLimited } from '@/lib/rate-limit';

const MAX_BODY_LENGTH = 20_000;
const MIN_FILL_TIME_MS = 2000;

function failure(status: number, error: string, extra?: object) {
  return Response.json({ error, ...extra }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && URL.parse(origin)?.host !== request.headers.get('host')) {
    return failure(403, 'Messages can only be sent from this site.');
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_LENGTH) return failure(413, 'The message is too long.');

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) throw new Error('Not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return failure(400, 'The message could not be read.');
  }

  const { values, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return failure(400, 'Check the marked fields and send again.', { fields: errors });
  }

  // People leave the hidden field empty and need more than a moment to write.
  const elapsed = typeof body.elapsed === 'number' ? body.elapsed : 0;
  if (body.website || elapsed < MIN_FILL_TIME_MS) {
    return failure(400, 'The message looked automated and was not sent. Wait a moment and send again.');
  }

  const client = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(client)) {
    return failure(429, 'Too many messages from this connection. Try again in ten minutes.');
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === 'MOCK_KEY') {
    return failure(503, 'The form cannot send messages right now.');
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: profile.email,
      replyTo: values.email,
      subject: `Portfolio message from ${values.name}`,
      text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    });
    if (error) throw new Error(error.message);
    return Response.json({ success: true });
  } catch (error) {
    console.error('Contact email failed:', error instanceof Error ? error.message : error);
    return failure(502, 'The message was not sent because the email service failed.');
  }
}
