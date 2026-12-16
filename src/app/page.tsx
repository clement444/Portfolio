import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { AboutSection } from '@/components/sections/about-section';
import { CertificationsSection } from '@/components/sections/certifications-section';
import { ContactSection } from '@/components/sections/contact-section';
import { HeroSection } from '@/components/sections/hero-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ResumeSection } from '@/components/sections/resume-section';
import { SecuritySection } from '@/components/sections/security-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { StatisticsSection } from '@/components/sections/statistics-section';
import { TechWatchSection } from '@/components/sections/tech-watch-section';
import { TimelineSection } from '@/components/sections/timeline-section';

export default function HomePage() {
  return (
    <div className='flex min-h-screen flex-col'>
      <a
        href='#contenu'
        className='sr-only rounded-full bg-bg-strong-950 px-4 py-2 text-label-sm text-text-white-0 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50'
      >
        Aller au contenu
      </a>
      <SiteHeader />
      <main id='contenu'>
        <HeroSection />
        <StatisticsSection />
        <AboutSection />
        <SecuritySection />
        <SkillsSection />
        <ProjectsSection />
        <TimelineSection />
        <CertificationsSection />
        <TechWatchSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
