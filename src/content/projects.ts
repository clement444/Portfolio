import type { Project } from '@/types/content';

export const projects: Project[] = [
  {
    id: 'projet-sql-soc',
    title: 'Base de données analytique pour un SOC',
    description:
      "Projet de SQL avancé réalisé à quatre dans le cadre du module PostgreSQL. La base modélise un SOC : des équipements surveillés dont les adresses IP sont stockées en type INET, des règles de détection, des alertes horodatées et des incidents assignés à des analystes organisés en hiérarchie. J'ai créé les tables des équipements et des règles de détection, puis écrit des requêtes de fenêtrage (cumul, LAG, ROWS BETWEEN) et d'analyse (FILTER, ROLLUP). Le dépôt contient le schéma de 5 tables, un jeu de données de 240 alertes et un journal de bord.",
    technologies: ['PostgreSQL', 'SQL'],
    isFeatured: true,
    codeSnippet: `SELECT
    CASE
        WHEN GROUPING(e.zone_reseau) = 1 THEN 'TOTAL GENERAL'
        ELSE e.zone_reseau
    END AS zone_reseau,
    CASE
        WHEN GROUPING(a.severite) = 1 AND GROUPING(e.zone_reseau) = 0 THEN 'Sous-total zone'
        WHEN GROUPING(a.severite) = 1 AND GROUPING(e.zone_reseau) = 1 THEN 'Toutes severites'
        ELSE a.severite
    END AS severite,
    COUNT(*) AS nb_alertes,
    ROUND(AVG(a.score_confiance), 1) AS score_moyen
FROM alertes a
JOIN equipements e ON a.equipement_id = e.equipement_id
GROUP BY ROLLUP(e.zone_reseau, a.severite)
ORDER BY e.zone_reseau NULLS LAST, a.severite NULLS LAST;`,
    repositoryUrl:
      'https://github.com/clement444/projet-sql-pauline_thomas_clement_damien',
  },
  {
    id: 'forum-node',
    title: 'Forum web en Node.js',
    description:
      "Version Node.js du forum, portée depuis le projet en Go. Inscription et connexion avec mots de passe hashés avec bcrypt, session par cookie, requêtes SQL paramétrées contre les injections, et vérification du propriétaire avant de modifier ou supprimer un post ou un commentaire. Les utilisateurs créent des posts avec catégories et image, commentent et likent. Le projet se lance en local ou avec Docker Compose.",
    technologies: ['JavaScript', 'Node.js', 'SQLite', 'EJS', 'Docker'],
    repositoryUrl: 'https://github.com/clement444/Projet-ProjJS.2-Forum',
  },
  {
    id: 'forum-go',
    title: 'Forum web en Go',
    description:
      "Forum web écrit en Go avec SQLite. Mots de passe hashés avec bcrypt, sessions stockées en base avec expiration à 24 heures et cookie HttpOnly, requêtes SQL paramétrées et templates html/template qui échappent le HTML. Posts avec catégories et image, commentaires, likes et dislikes, filtrage des posts et pages d'erreur 403, 404 et 500. Le projet se lance en local ou dans un conteneur Docker.",
    technologies: ['Go', 'SQLite', 'HTML', 'CSS', 'Docker'],
    isFeatured: true,
    image: {
      src: '/projets/forum-go.png',
      alt: "Page d'un post du forum avec son auteur, sa catégorie, les votes et deux commentaires",
      width: 1280,
      height: 720,
    },
    repositoryUrl: 'https://github.com/clement444/Projet---ProjJS.2---Forum',
  },
  {
    id: 'uno-web',
    title: 'UNO en ligne',
    description:
      "Jeu de UNO multijoueur réalisé à quatre, communiquant en WebSocket. Création de compte et connexion avec mot de passe hashé et jeton JWT valable 24 heures, lobby avec recherche de salons, salle d'attente jusqu'à quatre joueurs, règles classiques dont le UNO et le Contre-UNO, et joueurs automatiques. J'ai écrit l'écran de jeu et relié l'interface à la logique serveur (jouer, piocher, UNO, bots). Le serveur tourne avec Bun.",
    technologies: ['JavaScript', 'HTML', 'CSS', 'Bun'],
    isFeatured: true,
    image: {
      src: '/projets/uno-web.png',
      alt: "Lobby du jeu UNO avec la création d'un salon et la liste des salons disponibles",
      width: 1280,
      height: 720,
    },
    repositoryUrl: 'https://github.com/clement444/Projet-Uno-Web',
  },
  {
    id: 'java-arena',
    title: 'Pokémon Arena en Java',
    description:
      "Jeu console réalisé seul pour le cours de programmation orientée objet. Le joueur dirige un dresseur, combat des Pokémon sauvages avec un système d'avantages de type, utilise des objets, achète dans une boutique et sauvegarde sa progression dans un fichier CSV. Le projet met en pratique l'héritage, le polymorphisme, l'encapsulation, les collections et les exceptions personnalisées.",
    technologies: ['Java'],
    repositoryUrl: 'https://github.com/clement444/PROJET-JAVA-ARENA',
  },
  {
    id: 'campus-library',
    title: 'Campus Library',
    description:
      "Application web en Go réalisée à deux pour un examen de Git avancé. Elle affiche une liste de livres, la fiche détaillée de chaque livre et une page de contact. Le travail est découpé en branches (backend, style, pages d'accueil, de livre et de contact) fusionnées dans la branche dev, puis dans main par pull request.",
    technologies: ['Go', 'HTML', 'CSS'],
    repositoryUrl: 'https://github.com/clement444/exam-git-avance',
  },
  {
    id: 'mini-wiki-tech',
    title: 'Mini wiki technique sur Git',
    description:
      "Wiki réalisé à trois qui présente le workflow Git et les outils associés. Il explique les bases de Git pour les débutants et regroupe les commandes utiles. J'ai écrit le style, la page sur le workflow et l'introduction.",
    technologies: ['HTML', 'CSS'],
    repositoryUrl: 'https://github.com/clement444/mini-wiki-tech',
  },
];
