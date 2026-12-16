import Image from 'next/image';
import { RiGithubFill } from '@remixicon/react';

import * as LinkButton from '@/components/ui/link-button';
import * as Tag from '@/components/ui/tag';
import { cn } from '@/utils/cn';
import type { Project } from '@/types/content';

interface FeaturedProjectCardProps {
  project: Project;
  isReversed: boolean;
}

export function FeaturedProjectCard({
  project,
  isReversed,
}: FeaturedProjectCardProps) {
  return (
    <article className='grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12'>
      <div className={cn(isReversed && 'lg:order-2')}>
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            unoptimized
            className='w-full rounded-2xl shadow-regular-md ring-1 ring-inset ring-stroke-soft-200'
          />
        ) : null}
        {project.codeSnippet ? (
          <pre
            tabIndex={0}
            aria-label={`Extrait de code du projet ${project.title}`}
            className='overflow-x-auto rounded-2xl bg-bg-weak-50 p-5 font-mono text-paragraph-xs text-text-strong-950 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none focus-visible:ring-2 focus-visible:ring-primary-base'
          >
            <code>{project.codeSnippet}</code>
          </pre>
        ) : null}
      </div>

      <div>
        <h3 className='text-title-h5 text-text-strong-950'>{project.title}</h3>
        <p className='mt-3 text-paragraph-md text-text-sub-600'>
          {project.description}
        </p>
        <ul className='mt-5 flex flex-wrap gap-2'>
          {project.technologies.map((technology) => (
            <li key={technology}>
              <Tag.Root variant='gray'>{technology}</Tag.Root>
            </li>
          ))}
        </ul>
        <div className='mt-6'>
          <LinkButton.Root asChild variant='primary' size='medium'>
            <a
              href={project.repositoryUrl}
              target='_blank'
              rel='noreferrer noopener'
            >
              <LinkButton.Icon as={RiGithubFill} />
              Voir le dépôt
            </a>
          </LinkButton.Root>
        </div>
      </div>
    </article>
  );
}
