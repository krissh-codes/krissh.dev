export const SECTION_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Statistics', href: '#statistics' },
    { label: 'Contact', href: '#contact' }
] as const;

export type SectionLink = (typeof SECTION_LINKS)[number];
export type SectionHref = SectionLink['href'];
