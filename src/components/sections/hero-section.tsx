import { RiArrowRightLine, RiEyeLine, RiMapPinLine } from '@remixicon/react';

import { DotPattern } from '@/components/layout/dot-pattern';
import * as Badge from '@/components/ui/badge';
import * as Button from '@/components/ui/button';
import { profile } from '@/content/profile';

export function HeroSection() {
  return (
    <section id='accueil' className='relative scroll-mt-4 overflow-hidden'>
      <DotPattern className='text-stroke-soft-200' />

      <div className='relative mx-auto w-full max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:pb-28 lg:pt-28'>
        <div className='max-w-3xl'>
          <div className='flex flex-wrap gap-2'>
            <Badge.Root variant='light' color='green' size='medium'>
              <Badge.Dot />
              Recherche d&apos;alternance
            </Badge.Root>
            <Badge.Root variant='stroke' color='gray' size='medium'>
              <Badge.Icon as={RiMapPinLine} />
              {profile.location}
            </Badge.Root>
          </div>

          <h1 className='mt-6 text-title-h3 text-text-strong-950 sm:text-title-h2 lg:text-title-h1'>
            {profile.fullName}
          </h1>
          <p className='mt-4 text-label-md text-primary-base dark:text-blue-400 sm:text-label-lg'>
            {profile.jobTitle}
          </p>
          <p className='mt-5 max-w-xl text-paragraph-md text-text-sub-600'>
            {profile.introduction}
          </p>

          <div className='mt-8 flex flex-wrap gap-3'>
            <Button.Root asChild variant='primary' mode='filled' size='medium'>
              <a href='#contact'>
                Me contacter
                <Button.Icon as={RiArrowRightLine} />
              </a>
            </Button.Root>
            <Button.Root asChild variant='neutral' mode='stroke' size='medium'>
              <a href='#projets'>Voir mes projets</a>
            </Button.Root>
            <Button.Root asChild variant='neutral' mode='stroke' size='medium'>
              <a href='#veille'>Voir ma veille</a>
            </Button.Root>
            <Button.Root asChild variant='neutral' mode='ghost' size='medium'>
              <a href={profile.resumeUrl} target='_blank' rel='noreferrer noopener'>
                <Button.Icon as={RiEyeLine} />
                Voir mon CV
              </a>
            </Button.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
