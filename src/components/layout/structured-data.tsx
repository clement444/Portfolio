import { headers } from 'next/headers';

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

export async function StructuredData() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <script
      type='application/ld+json'
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(personData).replace(/</g, '\\u003c'),
      }}
    />
  );
}
