import type { Objective } from '@/types/content';

export const objectives: Objective[] = [
  {
    id: 'stage-rssi',
    title: 'Stage RSSI',
    detail:
      "Aux côtés de la RSSI de la Communauté d'Agglomération Hérault Méditerranée.",
    period: '31 mai au 2 juillet 2027 : 5 semaines, 175 heures',
    missions: [
      "Automatiser un script de mise à jour des vulnérabilités",
      "Installer et configurer l'outil CISO Assistant",
    ],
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
