import {
  RiBriefcaseLine,
  RiGraduationCapLine,
  RiShieldCheckLine,
} from '@remixicon/react';

import * as Badge from '@/components/ui/badge';
import { cn } from '@/utils/cn';
import type { Objective, ObjectiveStatus } from '@/types/content';
import type { IconComponent } from '@/types/icon';

interface ObjectiveCardProps {
  objective: Objective;
}

const objectiveIcons: Record<string, IconComponent> = {
  'stage-rssi': RiShieldCheckLine,
  alternance: RiBriefcaseLine,
  master: RiGraduationCapLine,
};

const statusColors: Record<ObjectiveStatus, 'orange' | 'blue' | 'gray'> = {
  upcoming: 'orange',
  searching: 'blue',
  planned: 'gray',
};

export function ObjectiveCard({ objective }: ObjectiveCardProps) {
  const Icon = objectiveIcons[objective.id];

  const isFeatured = objective.missions !== undefined;

  return (
    <article
      className={cn(
        'flex flex-col rounded-2xl bg-bg-white-0 p-6 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200',
        isFeatured && 'sm:p-8 md:col-span-2',
      )}
    >
      <div className='flex items-start justify-between gap-3'>
        <span className='flex size-10 items-center justify-center rounded-10 bg-bg-weak-50 ring-1 ring-inset ring-stroke-soft-200'>
          <Icon className='size-5 text-text-strong-950' />
        </span>
        <Badge.Root
          variant='light'
          color={statusColors[objective.status]}
          size='medium'
        >
          {objective.statusLabel}
        </Badge.Root>
      </div>

      <h3
        className={cn(
          'mt-5 text-text-strong-950',
          isFeatured ? 'text-label-lg' : 'text-label-md',
        )}
      >
        {objective.title}
      </h3>
      {objective.period ? (
        <p className='mt-1 font-mono text-paragraph-xs text-text-sub-600'>
          {objective.period}
        </p>
      ) : null}
      <p className='mt-2 text-paragraph-sm text-text-sub-600'>
        {objective.detail}
      </p>

      {objective.missions ? (
        <div className='mt-6 border-t border-stroke-soft-200 pt-6'>
          <p className='text-subheading-xs uppercase text-text-sub-600'>
            Mes missions
          </p>
          <ol className='mt-4 grid gap-3 sm:grid-cols-2'>
            {objective.missions.map((mission, index) => (
              <li
                key={mission}
                className='flex items-start gap-3 rounded-xl bg-bg-weak-50 p-4 ring-1 ring-inset ring-stroke-soft-200'
              >
                <span className='font-mono text-label-sm text-primary-base'>
                  {index + 1}
                </span>
                <span className='text-label-sm text-text-strong-950'>
                  {mission}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </article>
  );
}
