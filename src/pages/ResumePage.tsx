import {
  FaFacebook,
  FaFileDownload,
  FaGithub,
  FaPhoneAlt,
} from 'react-icons/fa';
import { FaLinkedin, FaLocationDot } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';

export default function ResumePage() {
  function downloadPdf() {
    const link = document.createElement('a');
    link.href = '/Ausrine_Abariute_CV.pdf';
    link.download = 'Ausrine_Abariute_CV.pdf';
    link.click();
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex justify-center xl:justify-end">
        <button onClick={downloadPdf} className="button rounded-full">
          <FaFileDownload />
          Download PDF
        </button>
      </div>

      <div className="grid bg-white font-light text-neutral-900 md:grid-cols-[1fr_2fr]">
        <section className="z-40 divide-y-1 divide-[#fff4e2] bg-[#FFDAB9] px-10 py-6">
          <div className="flex h-[200px] items-center justify-center">
            <img
              src="./resume-pic.jpg"
              alt="Photo of Aušrinė Abariūtė"
              className="h-3/4 rounded-full"
            />
          </div>

          <article className="py-5">
            <h2 className="pb-4 text-center text-xl font-semibold capitalize">
              Contacts
            </h2>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="w-5 text-xl">
                  <FaPhoneAlt />
                </span>
                <span>+370 630 23934</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 text-xl">
                  <MdEmail />
                </span>
                <span>a.abariute@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 text-xl">
                  <FaLocationDot />
                </span>
                <span>Vilnius, Lithuania</span>
              </div>
            </div>
          </article>
          <article className="py-5">
            <h2 className="pb-4 text-center text-xl font-semibold capitalize">
              Social links
            </h2>
            <div className="flex justify-center gap-4 text-2xl text-[#ca8846]">
              <a
                href="https://www.facebook.com/au6ra/"
                target="_blank"
                className="hover:text-[#fca853]"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.linkedin.com/in/au%C5%A1rin%C4%97-abari%C5%ABt%C4%97-ba2267166/"
                target="_blank"
                className="hover:text-[#fca853]"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/aabariute"
                target="_blank"
                className="hover:text-[#fca853]"
              >
                <FaGithub />
              </a>
            </div>
          </article>
          <article className="py-5">
            <h2 className="pb-4 text-center text-xl font-semibold capitalize">
              Tech skills
            </h2>
            <ul className="ml-4 list-outside list-disc leading-[1.75]">
              <li>
                HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js
              </li>
              <li>Tailwind CSS, basic UI/UX principles</li>
              <li>Node.js, Express.js, Supabase, MongoDB</li>
              <li>Git & GitHub</li>
              <li>R Studio, Latex</li>
            </ul>
          </article>
          <article className="py-5">
            <h2 className="pb-4 text-center text-xl font-semibold capitalize">
              Education
            </h2>
            <ul className="ml-4 flex list-outside list-disc flex-col gap-3 leading-[1.5]">
              <li>
                <span className="font-normal">Masters of Mathematics</span>
                <p className="italic">
                  Vilnius University, Vilnius, 2022 &ndash; 2024
                </p>
              </li>
              <li>
                <span className="font-normal">Bachelor of Econometrics</span>
                <p className="italic">
                  Vilnius University, Vilnius, 2016 &ndash; 2020
                </p>
              </li>
              <li>
                <span className="font-normal">Secondary education</span>
                <p className="italic">
                  Visaginas Technology and Business Vocational Education and
                  Training Centre, Visaginas, 2013 &ndash; 2015
                </p>
              </li>
            </ul>
          </article>
          <article className="py-5">
            <h2 className="pb-4 text-center text-xl font-semibold capitalize">
              Languages
            </h2>
            <div className="flex flex-col gap-1">
              <span>English &ndash; B2 / C1 level</span>
              <span>Lithuanian &ndash; native</span>
            </div>
          </article>
        </section>

        <section className="divide-y-1 divide-[#fae3bf] px-10 py-6">
          <div className="flex h-[200px] items-center">
            <h1 className="text-3xl font-bold tracking-wider uppercase">
              Aušrinė Abariūtė
            </h1>
          </div>

          <article className="py-5">
            <h2 className="pb-4 text-xl font-semibold capitalize">About me</h2>
            <p className="leading-[1.75]">
              I am currently working in accounting but eager to shift my career
              path toward frontend / fullstack development. For over a year I
              have been learning programming independently, building projects
              and strengthening my technical skills. With a strong analytical
              mindset and logical thinking, I can quickly grasp new concepts and
              apply them in practice. I am curious, highly motivated, and
              excited to contribute as a Junior Frontend / Fullstack Developer
              while continuing to grow professionally.
            </p>
          </article>

          <article className="py-5">
            <h2 className="pb-4 text-xl font-semibold capitalize">
              My projects
            </h2>

            <div className="mb-6">
              <h3 className="text-lg font-normal">
                🐧 Pingguin &ndash; Real-time Chat Application
              </h3>
              <div className="ml-7 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-2 text-sm text-gray-800">
                <span>Live Demo: </span>
                <a
                  href="https://pingguin.onrender.com/"
                  target="_blank"
                  className="text-gray-700 underline hover:text-indigo-700"
                >
                  https://pingguin.onrender.com/
                </a>
                <span>Github: </span>
                <a
                  href="https://github.com/aabariute/pingguin"
                  target="_blank"
                  className="text-gray-700 underline hover:text-indigo-700"
                >
                  https://github.com/aabariute/pingguin
                </a>
              </div>

              <ul className="ml-5 list-outside list-disc leading-[1.75]">
                <li>
                  Built with React, TypeScript, Tailwind CSS, and Socket.IO for
                  real-time messaging;
                </li>
                <li>
                  Implemented features such as image messages, user
                  authentication (JWT), online user tracking, and responsive UI
                  with dark/light themes;
                </li>
                <li>Backend powered by Node.js, Express, and MongoDB.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-normal">
                🎮 Game Station &ndash; E-commerce Website
              </h3>
              <div className="ml-7 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-2 text-sm text-gray-800">
                <span>Live Demo: </span>
                <a
                  href="https://game-station-kohl.vercel.app/"
                  target="_blank"
                  className="text-gray-700 underline hover:text-indigo-700"
                >
                  https://game-station-kohl.vercel.app/
                </a>
                <span>Github: </span>
                <a
                  href="https://github.com/aabariute/game-station"
                  target="_blank"
                  className="text-gray-700 underline hover:text-indigo-700"
                >
                  https://github.com/aabariute/game-station
                </a>
              </div>
              <ul className="ml-5 list-outside list-disc leading-[1.75]">
                <li>
                  Full-stack web application built with Next.js, Supabase, and
                  Stripe for payment integration;
                </li>
                <li>
                  Includes product filtering, sorting, pagination, checkout
                  process, and user authentication (NextAuth);
                </li>
                <li>
                  Responsive UI designed with Tailwind CSS for a modern
                  experience.
                </li>
              </ul>
            </div>
          </article>

          <article className="py-5">
            <h2 className="pb-4 text-xl font-semibold capitalize">
              Employment history
            </h2>

            <div className="mb-6">
              <h3 className="text-lg font-normal">
                Accountant at UAB Persense Accounting, Vilnius
              </h3>
              <p className="py-1 pb-4 text-gray-700 italic">
                December 2020 &ndash; Now
              </p>
              <ul className="ml-5 list-outside list-disc leading-[1.75]">
                <li>
                  Sales and purchases accounting, invoices and payments booking;
                </li>
                <li>Handling incoming and outgoing payments, write offs;</li>
                <li>
                  Collaborating closely with the business and other colleagues;
                </li>
                <li>Support month-end and year-end close process;</li>
                <li>Balances reconsiliation with vendors and customers;</li>
                <li>Other tasks from the manager and colleagues.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-normal">
                Live Streaming Data Analyst at MarkMonitor, Vilnius
              </h3>
              <p className="py-1 pb-4 text-gray-700 italic">
                September 2018 &ndash; February 2019
              </p>
              <ul className="ml-5 list-outside list-disc leading-[1.75]">
                <li>
                  Use multiple technologies to detect, analyze and remove
                  infringing online content;
                </li>
                <li>Generate standard and customized reports;</li>
                <li>Work as team player.</li>
              </ul>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
