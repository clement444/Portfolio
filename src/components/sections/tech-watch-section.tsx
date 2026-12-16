import { RiExternalLinkLine } from '@remixicon/react';

import { PageSection } from '@/components/layout/page-section';
import * as Button from '@/components/ui/button';
import { watch } from '@/content/watch';

export function TechWatchSection() {
  return (
    <PageSection
      id='veille'
      eyebrow='Veille'
      title={watch.title}
      description={watch.description}
    >
      <div className='mx-auto max-w-3xl rounded-2xl bg-bg-white-0 p-6 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200 sm:p-8'>
        <dl className='divide-y divide-stroke-soft-200'>
          {watch.facts.map((fact) => (
            <div
              key={fact.id}
              className='grid gap-1 py-4 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6'
            >
              <dt className='text-label-md text-text-strong-950'>
                {fact.label}
              </dt>
              <dd className='text-paragraph-md text-text-sub-600'>
                {fact.text}
              </dd>
            </div>
          ))}
        </dl>
        <div className='mt-6'>
          <Button.Root asChild variant='primary' mode='filled' size='medium'>
            <a href={watch.url} target='_blank' rel='noreferrer noopener'>
              Ouvrir la veille
              <Button.Icon as={RiExternalLinkLine} />
            </a>
          </Button.Root>
        </div>
      </div>
    </PageSection>
  );
}
