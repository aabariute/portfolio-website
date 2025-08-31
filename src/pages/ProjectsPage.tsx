import ProjectCard from '../components/ProjectCard';
import { projects } from '../lib/dev-data/projects';

export default function ProjectsPage() {
  return (
    <section className="flex-1 px-2 sm:px-6">
      <h1 className="mb-8 text-4xl font-semibold md:mb-16 md:text-5xl">
        My Recent{' '}
        <span className="text-[var(--color-primary-base)]">Works.</span>
      </h1>

      <div className="flex flex-col gap-6 md:gap-16">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </section>
  );
}
