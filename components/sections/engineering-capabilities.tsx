import { Section } from '@/components/layout/section';
import { getProjectLinks } from '@/data/projects';
import { orbits } from '@/data/skills';
import { CapabilityOrbits } from './capability-orbits';

export function EngineeringCapabilities() {
  const view = orbits.map((orbit) => ({
    name: orbit.name,
    capabilities: orbit.capabilities.map(({ projects, ...capability }) => ({
      ...capability,
      links: getProjectLinks(projects),
    })),
  }));

  return (
    <Section id="capabilities">
      <CapabilityOrbits orbits={view} />
    </Section>
  );
}
