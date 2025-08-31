import React, { useEffect, useRef, useState } from 'react';
import { FaSun } from 'react-icons/fa';
import { MdNightlight } from 'react-icons/md';
import { NavLink } from 'react-router-dom';
import { useDarkMode } from '../context/useDarkMode';
import { navLinks } from '../lib/constants';

export default function Header() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [shadow, setShadow] = useState<boolean>(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 1) {
        setShadow(true);
      } else {
        setShadow(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 z-50 w-full bg-[var(--color-grey-300)]/70 py-1.5 backdrop-blur-md ${
        shadow ? 'shadow-[0_8px_20px_-10px_rgba(0,0,0,0.3)]' : ''
      }`}
    >
      <div className="mx-auto flex max-w-full items-center justify-between px-4 lg:max-w-[85%] lg:px-0">
        <div
          className={`flex h-8 w-8 items-center rounded-full p-2 transition duration-200 hover:bg-[var(--color-primary-base)]/20 sm:h-10 sm:w-10 ${
            isDarkMode ? 'bg-white/10' : 'bg-black/10'
          }`}
        >
          <img
            src={isDarkMode ? 'logo-white.png' : 'logo-black.png'}
            alt="Website logo"
          />
        </div>

        <nav className="rounded-full border border-black/10 bg-black/5 px-1 py-1">
          <ul className="flex items-center justify-between text-[10px] font-extralight sm:text-xs md:text-sm">
            {navLinks.map((link) => (
              <React.Fragment key={link.href}>
                <NavLink
                  to={link.href}
                  className="rounded-full px-3 py-1.5 transition hover:opacity-80"
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? 'rgba(0, 0, 0, 0.2)' : '',
                  })}
                >
                  {link.label}
                </NavLink>
              </React.Fragment>
            ))}
          </ul>
        </nav>

        <button
          onClick={toggleDarkMode}
          className="cursor-pointer rounded-md border border-black/10 bg-black/5 px-3 py-2 backdrop-blur-md"
        >
          {isDarkMode ? <FaSun /> : <MdNightlight />}
        </button>
      </div>
    </header>
  );
}
