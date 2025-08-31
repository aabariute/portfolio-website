import { FaGithub } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import TextTyping from '../components/TextTyping';
import { useDarkMode } from '../context/useDarkMode';

export default function HomePage() {
  const { isDarkMode } = useDarkMode();

  return (
    <section className="relative mt-18 flex flex-1 flex-col justify-between overflow-x-hidden px-2 sm:px-6">
      <div>
        <span className="text-2xl font-semibold text-[var(--color-primary-base)] sm:text-3xl md:text-4xl lg:text-5xl">
          Hi there! I'm
        </span>
        <h1 className="mt-3 ml-4 text-4xl font-bold text-[var(--color-grey-900)] sm:text-5xl md:text-7xl lg:text-8xl">
          Aušrinė Abariūtė.
        </h1>
        <TextTyping />
      </div>

      <div className="ml-4 flex flex-col gap-4">
        <span className="gradient text-4xl md:text-6xl">
          Get in touch with me
        </span>
        <div className="flex gap-1 sm:gap-2">
          <a
            href="https://github.com/aabariute"
            target="_blank"
            className="button"
          >
            <FaGithub size={20} className="text-[var(--color-primary-dark)]" />
            <span className="font-semibold"> Github </span>
          </a>
          <a
            href="https://www.linkedin.com/in/au%C5%A1rin%C4%97-abari%C5%ABt%C4%97-ba2267166"
            target="_blank"
            className="button"
          >
            <FaLinkedin
              size={20}
              className="text-[var(--color-primary-dark)]"
            />
            <span className="font-semibold"> LinkedIn </span>
          </a>
          <button
            className="button"
            onClick={() =>
              (window.location.href = 'mailto:a.abariute@gmail.com')
            }
          >
            <MdEmail size={20} className="text-[var(--color-primary-dark)]" />
            <span className="font-semibold"> Email </span>
          </button>
        </div>
      </div>

      <div className="absolute inset-y-0 right-0 max-w-2/3 md:max-w-1/2">
        <div className="flex h-full items-center">
          <img
            src={
              isDarkMode
                ? './homepage-pic-white.png'
                : './homepage-pic-black.png'
            }
            className="transition duration-300 hover:rotate-3"
            alt="Illustration on the homepage"
          />
        </div>
      </div>
    </section>
  );
}
