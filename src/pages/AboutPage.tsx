import TechnologyBadge from '../components/TechnologyBadge';
import { technologiesMap } from '../lib/constants';

export default function AboutPage() {
  return (
    <section className="flex-1 px-2 sm:px-6">
      <h1 className="mb-8 text-4xl font-semibold md:mb-16 md:text-5xl">
        Know Who <span className="text-[var(--color-primary-base)]">I am.</span>
      </h1>

      <div className="grid gap-4 text-sm sm:text-base md:text-lg lg:grid-cols-[1fr_auto] lg:gap-10">
        <div className="leading-[1.75] font-light">
          <p>
            I&apos;m a self-taught web developer who has been learning mostly
            through Udemy courses and by experimenting with real projects. I
            enjoy building full-stack applications and exploring how to make
            them both practical and easy to use. While I&apos;m still improving
            my skills, I like the challenge of problem-solving and figuring out
            better ways to write cleaner code and design smoother user
            experiences. Web development has become something I genuinely enjoy,
            and I&apos;m always looking for opportunities to learn a bit more
            every day.
          </p>

          <p className="mt-5 mb-8">
            Outside of coding, I enjoy being in nature and exploring new tech
            &mdash; it keeps me curious and inspired in what I do.
          </p>

          <p className="mb-4 font-normal">
            I&apos;m constantly expanding my skill set &mdash; these are the
            core technologies I&apos;m currently learning and working with:
          </p>

          <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
            {Array.from(technologiesMap.keys()).map((tech, i) => (
              <TechnologyBadge
                key={i}
                name={tech}
                icon={technologiesMap.get(tech)}
              />
            ))}
          </div>
        </div>

        <div className="z-10 order-first justify-self-center lg:order-2">
          <img
            src="./about-me-pic.png"
            alt="Photo of Aušrinė Abariūtė"
            className="h-64 lg:h-80"
          />
        </div>
      </div>
    </section>
  );
}
