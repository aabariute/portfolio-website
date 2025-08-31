import { useEffect, useState } from 'react';
import { FiFacebook, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function SocialLinks() {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= window.innerHeight / 2) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed bottom-0 left-8 z-50 hidden transition-all duration-300 lg:block ${
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-10 opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-5 text-3xl text-[var(--color-primary-dark)]">
          <a href="https://github.com/aabariute" target="_blank">
            <FiGithub className="cursor-pointer transition-all duration-200 hover:scale-105 hover:text-[var(--color-primary-base)]" />
          </a>
          <a href="https://www.facebook.com/au6ra" target="_blank">
            <FiFacebook className="cursor-pointer transition-all duration-200 hover:scale-105 hover:text-[var(--color-primary-base)]" />
          </a>
          <a
            href="https://www.linkedin.com/in/au%C5%A1rin%C4%97-abari%C5%ABt%C4%97-ba2267166"
            target="_blank"
          >
            <FiLinkedin className="cursor-pointer transition-all duration-200 hover:scale-105 hover:text-[var(--color-primary-base)]" />
          </a>

          <div className="h-32 w-[1px] bg-[var(--color-grey-800)]"></div>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 bottom-2 z-50 flex justify-center transition-all duration-300 lg:hidden ${
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-10 opacity-0'
        }`}
      >
        <div className="flex justify-center rounded-full border border-zinc-700 bg-zinc-800 px-5 py-2.5">
          <div className="flex w-full items-center justify-between gap-6 text-xl text-[var(--color-primary-dark)]">
            <div className="flex gap-3">
              <a href="https://github.com/aabariute" target="_blank">
                <FiGithub className="cursor-pointer transition-all duration-200 hover:scale-105 hover:text-[var(--color-primary-base)]" />
              </a>
              <a href="https://www.facebook.com/au6ra" target="_blank">
                <FiFacebook className="cursor-pointer transition-all duration-200 hover:scale-105 hover:text-[var(--color-primary-base)]" />
              </a>
              <a
                href="https://www.linkedin.com/in/au%C5%A1rin%C4%97-abari%C5%ABt%C4%97-ba2267166"
                target="_blank"
              >
                <FiLinkedin className="cursor-pointer transition-all duration-200 hover:scale-105 hover:text-[var(--color-primary-base)]" />
              </a>
            </div>

            <span className="text-sm font-light">a.abariute@gmail.com</span>
          </div>
        </div>
      </div>
    </>
  );
}
