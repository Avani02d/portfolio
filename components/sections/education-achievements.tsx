import { Section } from '@/components/layout/section';
import { achievements, certifications, volunteering } from '@/data/achievements';
import { education } from '@/data/education';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-4 border-t border-dashed border-line py-10 lg:grid-cols-[14rem_1fr]">
      <h3 className="text-muted lg:pt-1.5">{label}</h3>
      {children}
    </div>
  );
}

export function EducationAchievements() {
  return (
    <Section id="education">
      <Row label="Education">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
          <div>
            <p className="font-serif text-3xl md:text-4xl">{education.institution}</p>
            <p className="mt-2 text-lg">{education.degree}</p>
            <p className="mt-1 text-muted">Affiliated to {education.university}</p>
          </div>
          <p className="text-muted">
            {education.period}, CGPA {education.cgpa}
          </p>
        </div>
      </Row>
      <Row label="Achievements">
        <ul className="grid gap-10 sm:grid-cols-2">
          {achievements.map((item) => (
            <li key={item.event}>
              <p className="font-serif text-3xl md:text-4xl">{item.title}</p>
              <p className="mt-2 text-lg">{item.event}</p>
              <p className="mt-1 text-muted">{item.detail}</p>
              <p className="mt-3 max-w-[44ch] leading-relaxed">{item.project}</p>
            </li>
          ))}
        </ul>
      </Row>
      <Row label="Certifications and learning">
        <ul className="space-y-4">
          {certifications.map((item) => (
            <li key={`${item.title} ${item.issuer}`} className="grid gap-x-8 sm:grid-cols-[1fr_15rem_7.5rem]">
              {item.url ? (
                <a href={item.url} className="dashed-link justify-self-start">
                  {item.title}
                  <span className="sr-only">, verify with {item.issuer}</span>
                </a>
              ) : (
                <span>{item.title}</span>
              )}
              <span className="text-muted">{item.issuer}</span>
              <span className="text-muted sm:text-right">{item.date}</span>
            </li>
          ))}
        </ul>
      </Row>
      <Row label="Volunteering">
        <ul className="space-y-4">
          {volunteering.map((item) => (
            <li key={item.organisation} className="grid gap-x-8 sm:grid-cols-[1fr_15rem]">
              <span>
                {item.role}
                <br />
                <span className="text-muted">{item.organisation}</span>
              </span>
              <span className="text-muted sm:text-right">{item.period}</span>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  );
}
