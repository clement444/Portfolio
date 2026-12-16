import { PageSection } from '@/components/layout/page-section';
import { securityConclusion, securityFacts } from '@/content/security-experience';

export function SecuritySection() {
  return (
    <PageSection
      id='securite-privee'
      eyebrow='Sécurité privée'
      title='Cinq ans de sécurité privée'
      description="Mon expérience de terrain avant la cybersécurité."
      isTinted
    >
      <dl className='mx-auto max-w-3xl divide-y divide-stroke-soft-200 border-y border-stroke-soft-200'>
        {securityFacts.map((fact) => (
          <div
            key={fact.id}
            className='grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8'
          >
            <dt className='text-label-md text-text-strong-950'>{fact.label}</dt>
            <dd className='text-paragraph-md text-text-sub-600'>{fact.text}</dd>
          </div>
        ))}
      </dl>
      <p className='mx-auto mt-8 max-w-3xl text-paragraph-md text-text-strong-950'>
        {securityConclusion}
      </p>
    </PageSection>
  );
}
