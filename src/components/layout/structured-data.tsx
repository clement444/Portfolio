import { profile } from '@/content/profile';

const personData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  jobTitle: 'Étudiant en Bachelor Cybersécurité',
  url: 'https://morere.fr',
  email: profile.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.location,
    addressCountry: 'FR',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Ynov Campus Montpellier',
  },
  sameAs: [profile.githubUrl, profile.linkedinUrl],
};

export function StructuredData() {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
    />
  );
}
