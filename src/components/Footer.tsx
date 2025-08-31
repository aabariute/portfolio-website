import { useEffect, useState } from 'react';
import { TbChecks, TbCopy } from 'react-icons/tb';

export default function Footer() {
  const [isEmailCopied, setIsEmailCopied] = useState<boolean>(false);

  function handleCopy() {
    navigator.clipboard.writeText('a.abariute@gmail.com');
    setIsEmailCopied(true);
  }

  useEffect(() => {
    if (isEmailCopied) {
      setTimeout(() => setIsEmailCopied(false), 5000);
    }
  }, [isEmailCopied]);

  return (
    <footer className="mx-auto flex flex-col items-center gap-10 bg-[var(--color-primary-light)]/20 pt-10 pb-15 lg:pb-3">
      <div className="flex flex-col items-center gap-4 md:gap-6">
        <h3 className="gradient p-2 text-4xl md:text-6xl">
          Let&apos;s Work Together
        </h3>
        <p className="max-w-3/4 text-center text-sm font-extralight md:max-w-2/3 md:text-base lg:max-w-1/2 lg:text-lg">
          I&apos;m excited to bring my skills to a team where I can learn, grow,
          and contribute. If you&apos;re looking for a motivated developer
          &mdash; let&apos;s connect.
        </p>
        <div onClick={handleCopy} className="button text-sm md:text-base">
          {isEmailCopied ? (
            <span className="flex items-center gap-2">
              <TbChecks size={20} />
              Copied to clickboard
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <TbCopy size={20} />
              a.abariute@gmail.com
            </span>
          )}
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[85%] justify-between text-sm text-zinc-500">
        <span className="hidden md:inline">
          Designed and Developed by Aušrinė
        </span>
        <span className="w-full text-center md:w-fit">
          &copy; {new Date().getFullYear()} Aušrinė Abariūtė.
        </span>
      </div>
    </footer>
  );
}
