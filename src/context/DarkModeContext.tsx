import { createContext, useState, useEffect } from 'react';

export type Theme = 'light' | 'dark';

type ThemeContextType = {
  isDarkMode: boolean;
  toggleDarkMode(): void;
};

const DarkModeContext = createContext<ThemeContextType>({} as ThemeContextType);

function DarkModeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(function (): boolean {
    const storedValue = localStorage.getItem('theme') as Theme;
    return storedValue
      ? JSON.parse(storedValue)
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  function toggleDarkMode() {
    setIsDarkMode((isDark) => !isDark);
  }

  useEffect(
    function () {
      localStorage.setItem('theme', JSON.stringify(isDarkMode));

      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      }
      if (!isDarkMode) {
        document.documentElement.classList.remove('dark');
      }
    },
    [isDarkMode]
  );

  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

export { DarkModeContext, DarkModeProvider };
