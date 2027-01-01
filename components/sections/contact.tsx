import { Section } from '@/components/layout/section';
import { profile } from '@/data/profile';
import { ContactForm } from './contact-form';

const links = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', text: 'Avani02d', href: profile.github },
  { label: 'LinkedIn', text: 'avani-d-poojary', href: profile.linkedin },
];

export function Contact() {
  const key = process.env.RESEND_API_KEY;

  return (
    <Section id="contact" heading={profile.contactHeading}>
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-muted">{profile.contactText}</p>
          <dl className="mt-10 space-y-3">
            {links.map((link) => (
              <div key={link.label} className="grid grid-cols-[4.5rem_minmax(0,1fr)] sm:grid-cols-[6rem_1fr]">
                <dt className="text-muted">{link.label}</dt>
                <dd className="[overflow-wrap:anywhere]">
                  <a href={link.href} className="dashed-link">
                    {link.text}
                  </a>
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] sm:grid-cols-[6rem_1fr]">
              <dt className="text-muted">Resume</dt>
              <dd className="[overflow-wrap:anywhere]">
                <a href={profile.resume} download className="dashed-link">
                  Download PDF
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm email={profile.email} canSend={Boolean(key) && key !== 'MOCK_KEY'} />
      </div>
    </Section>
  );
}
