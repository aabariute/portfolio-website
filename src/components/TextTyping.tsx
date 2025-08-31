import { useEffect, useRef } from 'react';

export default function TextTyping() {
  const typewriterRef = useRef<HTMLSpanElement>(null);

  function pause(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  useEffect(() => {
    const container = typewriterRef.current as HTMLDivElement | null;
    if (!container) throw new Error('No <div> container found.');

    const phrases: string[] = [
      'Self-taught Junior Web Developer',
      'Open for new job opportunities',
    ];
    let curPhrase = 0;

    async function textTyping() {
      while (true) {
        const curWord = phrases[curPhrase];

        for (let i = 0; i < curWord.length; i++) {
          container!.innerText = curWord.substring(0, i + 1);
          await pause(100);
        }

        await pause(2500);

        for (let i = curWord.length; i > 0; i--) {
          container!.innerText = curWord.substring(0, i - 1);
          await pause(50);
        }

        await pause(1500);

        if (curPhrase === phrases.length - 1) {
          curPhrase = 0;
        } else {
          curPhrase++;
        }
      }
    }
    textTyping();
  }, []);

  return (
    <div className="mt-6 ml-4 text-lg leading-[1.25] text-neutral-400 md:mt-8 md:text-2xl">
      <span ref={typewriterRef}></span>
      <span id="cursor" className="animate-pulse">
        |
      </span>
    </div>
  );
}
