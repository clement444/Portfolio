import { PageSection } from '@/components/layout/page-section';
import { FeaturedProjectCard } from '@/components/sections/featured-project-card';
import { ProjectCard } from '@/components/sections/project-card';
import { projects } from '@/content/projects';

const featuredProjects = projects.filter((project) => project.isFeatured);
const otherProjects = projects.filter((project) => !project.isFeatured);

export function ProjectsSection() {
  return (
    <PageSection
      id='projets'
      isTinted
      eyebrow='Projets'
      title="Ce que j'ai construit"
      description="Projets réalisés en cours ou en groupe, publiés sur mon GitHub."
    >
      <div className='flex flex-col gap-16 sm:gap-20'>
        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
            isReversed={index % 2 === 1}
          />
        ))}
      </div>

      <h3 className='mb-4 mt-20 text-label-lg text-text-strong-950'>
        Autres projets
      </h3>
      <div className='grid gap-4 md:grid-cols-2'>
        {otherProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </PageSection>
  );
}
