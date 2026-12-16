import type { NavigationLink } from '@/types/content';

const navigationLinks: NavigationLink[] = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Sécurité privée', href: '#securite-privee' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Veille', href: '#veille' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
];

export function getNavigationLinks(): NavigationLink[] {
  return navigationLinks;
}
