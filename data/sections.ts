export const sections = [
  { id: 'introduction', numeral: 'I', title: 'Introduction' },
  { id: 'work', numeral: 'II', title: 'Selected work' },
  { id: 'expertise', numeral: 'III', title: 'Technical expertise' },
  { id: 'capabilities', numeral: 'IV', title: 'Engineering capabilities' },
  { id: 'experience', numeral: 'V', title: 'Experience' },
  { id: 'education', numeral: 'VI', title: 'Education and achievements' },
  { id: 'process', numeral: 'VII', title: 'Engineering process' },
  { id: 'contact', numeral: 'VIII', title: 'Contact' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export function getSection(id: SectionId) {
  return sections.find((section) => section.id === id)!;
}
