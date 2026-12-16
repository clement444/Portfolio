import type { Watch } from '@/types/content';

export const watch: Watch = {
  title: 'Veille cybersécurité',
  description:
    "J'ai créé un site de veille qui rassemble les failles, les alertes et les menaces. Il se met à jour tout seul.",
  url: 'https://veille.morere.fr',
  facts: [
    {
      id: 'rythme',
      label: 'Mise à jour',
      text: 'Toutes les deux heures, avec des notifications.',
    },
    {
      id: 'sources',
      label: 'Sources',
      text: '14 sources, dont la liste complète est sur le site.',
    },
    {
      id: 'tri',
      label: 'Lecture',
      text: 'Filtres par criticité, par date et par source, et recherche.',
    },
    {
      id: 'flux',
      label: 'Flux RSS',
      text: 'Un flux général et un flux des sujets critiques.',
    },
  ],
};
