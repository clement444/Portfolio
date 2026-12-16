import type { Objective } from '@/types/content';

export const objectives: Objective[] = [
  {
    id: 'stage-rssi',
    title: 'Stage RSSI',
    detail:
      "Du 31 mai au 2 juillet 2027, soit 5 semaines et 175 heures, aux côtés de la RSSI de la Communauté d'Agglomération Hérault Méditerranée. Missions : automatiser un script de mise à jour des vulnérabilités, puis installer et configurer l'outil CISO Assistant.",
    status: 'upcoming',
    statusLabel: 'À venir',
  },
  {
    id: 'alternance',
    title: 'Alternance',
    detail: 'Je cherche une alternance en cybersécurité pour la suite de mon cursus.',
    status: 'searching',
    statusLabel: 'En recherche',
  },
  {
    id: 'master',
    title: 'Master Cybersécurité',
    detail: 'Poursuite des études en Master Cybersécurité à Ynov Campus après le Bachelor.',
    status: 'planned',
    statusLabel: 'Prévu',
  },
];
