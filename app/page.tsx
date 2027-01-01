import type { Metadata } from 'next';
import { SectionIndex } from '@/components/navigation/section-index';
import { Contact } from '@/components/sections/contact';
import { EducationAchievements } from '@/components/sections/education-achievements';
import { EngineeringCapabilities } from '@/components/sections/engineering-capabilities';
import { EngineeringProcess } from '@/components/sections/engineering-process';
import { ExperienceSection } from '@/components/sections/experience';
import { Introduction } from '@/components/sections/introduction';
import { SelectedWork } from '@/components/sections/selected-work';
import { TechnicalExpertise } from '@/components/sections/technical-expertise';
import { JsonLd } from '@/components/ui/json-ld';
import { personData } from '@/lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={personData()} />
      <Introduction />
      <SelectedWork />
      <TechnicalExpertise />
      <EngineeringCapabilities />
      <ExperienceSection />
      <EducationAchievements />
      <EngineeringProcess />
      <Contact />
      <SectionIndex />
    </>
  );
}
