import { useEffect, useRef, useState } from 'react';
import { BiSolidRightArrow } from 'react-icons/bi';
import { FaGithub } from 'react-icons/fa';
import { TbListDetails } from 'react-icons/tb';
import { technologiesMap } from '../lib/constants';
import type { Project } from '../lib/dev-data/projects';
import TechnologyBadge from './TechnologyBadge';

export default function ProjectCard({ project }: { project: Project }) {
  const {
    name,
    description,
    summary,
    features,
    technologies,
    githubLink,
    demoLink,
    backgroundPicture,
    desktopPicture,
    mobilePicture,
  } = project;
  const [expanded, setExpanded] = useState<boolean>(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const target = expanded ? detailsRef.current : cardRef.current;

    if (target) {
      const elementPosition =
        target.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: elementPosition - 100,
        behavior: 'smooth',
      });
    }
  }, [expanded]);

  // On mount always scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  const handleMouseEnter = () => {
    cardRef.current?.classList.add('card');
  };

  const handleMouseLeave = () => {
    if (!expanded) {
      cardRef.current?.classList.remove('card');
    }
  };

  return (
    <>
      <article
        className="group relative mx-auto aspect-[2/1] w-full rounded-3xl border border-zinc-800 bg-cover bg-left bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundPicture})` }}
      >
        <div
          ref={cardRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="absolute inset-0 rounded-3xl bg-black/70"
        >
          <div className="relative flex h-full w-full flex-col justify-center p-8 md:p-12">
            <div className="mb-2 flex flex-wrap gap-1 md:mb-6">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="mx-0.5 text-xl sm:text-2xl md:mx-1 md:text-5xl"
                >
                  {technologiesMap.get(tech)}
                </span>
              ))}
            </div>

            <h4 className="mb-1 text-3xl font-semibold text-neutral-50 sm:text-4xl md:mb-3 md:text-6xl">
              {name}
            </h4>

            <span className="mb-3 text-base font-extralight text-green-300 italic sm:text-lg md:text-2xl">
              {summary}
            </span>

            <div className="mt-3 flex gap-2 md:mt-5">
              <a
                href={githubLink}
                target="_blank"
                className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-black/30 px-3 py-1.5 text-neutral-50 hover:bg-black/20 md:px-4"
                aria-label="Open GitHub repository"
              >
                <FaGithub className="text-base text-[var(--color-primary-dark)] md:text-xl" />
                <span className="text-sm font-semibold md:text-base">
                  GitHub
                </span>
              </a>

              <a
                href={demoLink}
                target="_blank"
                className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-black/30 px-3 py-1.5 text-neutral-50 hover:bg-black/20 md:px-4"
                aria-label="Open live demo"
              >
                <BiSolidRightArrow className="text-base text-[var(--color-primary-dark)] md:text-xl" />
                <span className="text-sm font-semibold md:text-base">Demo</span>
              </a>
            </div>

            {!expanded && (
              <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center opacity-0 transition duration-300 group-hover:opacity-100 md:bottom-6">
                <button
                  onClick={() => setExpanded(true)}
                  className="button pointer-events-auto rounded-full bg-black/30 text-sm font-extralight text-white hover:bg-black/50"
                >
                  <TbListDetails size={16} />
                  Show details
                </button>
              </div>
            )}
          </div>
        </div>
      </article>

      {expanded && (
        <article ref={detailsRef} className="mx-auto max-w-6xl lg:mt-8">
          <div className="relative flex w-full flex-col-reverse items-center gap-6 lg:block">
            <div className="relative z-10 flex flex-col justify-between gap-6 text-sm lg:max-w-[66%]">
              <p className="bg-[var(--color-primary-base)] px-5 py-4 leading-[1.75] text-neutral-900">
                {description}
              </p>

              <ul className="list-none leading-[1.65] font-extralight text-[var(--color-grey-800)]">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="mt-0.5 mr-2 shrink-0"
                    >
                      <path
                        className="fill-[var(--color-primary-dark)]"
                        d="M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {technologies.map((tech) => (
                  <TechnologyBadge
                    key={tech}
                    name={tech}
                    icon={technologiesMap.get(tech)}
                  />
                ))}
              </div>
            </div>

            <div className="right-0 bottom-0 max-w-3/5 md:max-w-2/5 lg:absolute">
              <div className="relative">
                <img
                  src={desktopPicture}
                  alt={`Project "${name}" desktop preview`}
                />
                <div className="absolute -bottom-1 -left-8 max-w-[55%]">
                  <img
                    src={mobilePicture}
                    alt={`Project "${name}" desktop preview`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex w-full flex-col items-center md:mt-12">
            <button
              onClick={() => {
                setExpanded(false);
                cardRef.current?.classList.remove('card');
              }}
              className="button mb-2 rounded-full text-sm font-light"
            >
              Show less
            </button>

            <div className="mb-2 h-px w-1/3 bg-gradient-to-r from-[var(--color-primary-light)]/10 via-[var(--color-primary-base)] to-[var(--color-primary-light)]/10" />
            <div className="h-px w-2/3 bg-gradient-to-r from-[var(--color-primary-light)]/10 via-[var(--color-primary-dark)] to-[var(--color-primary-light)]/10" />
          </div>
        </article>
      )}
    </>
  );
}
