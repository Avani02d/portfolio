import Image from 'next/image';
import portrait from '@/public/images/profile/avani-d-poojary.webp';
import { education } from '@/data/education';
import { profile } from '@/data/profile';
import { getProject } from '@/data/projects';

const facts = [
  { term: 'Focus', detail: profile.positioning.join(', ') },
  { term: 'Studying', detail: `${education.degree}, ${education.institution}, ${education.period}` },
  { term: 'Based in', detail: profile.location },
];

export function Introduction() {
  const gallery = getProject('shopwise-plus')!.screenshots!;
  const second = getProject('bike-sharing-demand')!.screenshots!;

  return (
    <section id="introduction" aria-labelledby="introduction-heading">
      <div className="shell pb-16 pt-14 md:pb-20 md:pt-20">
        <p className="font-serif text-2xl italic md:text-3xl">
          Hello there, I’m{' '}
          <a href="#profile" className="dashed-link">
            {profile.firstName}
          </a>
          .
        </p>
        <h1 id="introduction-heading" className="mt-5 text-balance font-serif text-display">
          {profile.headline}
        </h1>
        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-[58ch] text-lg leading-relaxed text-muted">{profile.introduction}</p>
          <div>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <li>
                <a
                  href="#work"
                  className="inline-block rounded-md bg-peacock px-6 py-3.5 font-medium text-white transition-colors hover:bg-ink"
                >
                  Explore my work
                </a>
              </li>
              <li>
                <a href={profile.resume} download className="dashed-link py-2">
                  Download resume
                </a>
              </li>
              <li>
                <a href="#contact" className="dashed-link py-2">
                  Get in touch
                </a>
              </li>
            </ul>
            <ul className="mt-5 flex gap-7 text-sm text-muted">
              <li>
                <a href={profile.github} rel="me" className="dashed-link">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} rel="me" className="dashed-link">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Three real screens from two projects, standing on one line. */}
      <div className="bg-tint pt-10 md:pt-16">
        <div className="shell flex items-end justify-center gap-[3%]">
          <div className="hidden w-[22%] overflow-hidden rounded-t-2xl border-[0.4rem] border-b-0 border-ink md:block">
            <Image src={second.tablet.src} alt={second.tablet.alt} sizes="280px" />
          </div>
          <div className="w-[70%] overflow-hidden rounded-t-xl border-[0.4rem] border-b-0 border-ink md:w-[56%]">
            <Image
              src={gallery.desktop.src}
              alt={gallery.desktop.alt}
              loading="eager"
              sizes="(min-width: 1344px) 690px, 70vw"
            />
          </div>
          <div className="w-[24%] overflow-hidden rounded-t-2xl border-[0.3rem] border-b-0 border-ink md:w-[14%] md:border-[0.4rem]">
            <Image src={gallery.mobile.src} alt={gallery.mobile.alt} loading="eager" sizes="(min-width: 768px) 180px, 24vw" />
          </div>
        </div>
      </div>

      <div id="profile" className="shell grid gap-10 pt-20 md:grid-cols-[14rem_1fr] md:gap-16 md:pt-32 lg:grid-cols-[20rem_1fr]">
        <Image
          src={portrait}
          alt="Portrait of Avani D Poojary"
          sizes="(min-width: 1024px) 320px, 224px"
          className="w-56 rounded-md lg:w-full"
        />
        <div>
          <p className="max-w-[32ch] text-pretty font-serif text-3xl leading-snug md:text-4xl md:leading-snug">{profile.about}</p>
          <dl className="mt-10 border-t border-dashed border-line">
            {facts.map((fact) => (
              <div key={fact.term} className="grid gap-1 border-b border-dashed border-line py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-muted">{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
