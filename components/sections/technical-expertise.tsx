import { Section } from '@/components/layout/section';
import { getProjectLinks } from '@/data/projects';
import { coreSkill, skillGroups } from '@/data/skills';
import type { SkillGroup } from '@/types';
import { SkillsMatrix } from './skills-matrix';

function toCell({ projects, ...group }: SkillGroup) {
  return { ...group, links: getProjectLinks(projects) };
}

export function TechnicalExpertise() {
  return (
    <Section id="expertise">
      <SkillsMatrix core={toCell(coreSkill)} groups={skillGroups.map(toCell)} />
    </Section>
  );
}
