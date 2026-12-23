import { useState, useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

type ThemeMode = 'light' | 'dark' | 'system';

const DarkModeToggle = () => {
  const [mode, setMode] = useState<ThemeMode>('system');
  const [systemPrefersDark, setSystemPrefersDark] = useState(false);

  useEffect(() => {
    // Check saved preference
    const savedMode = localStorage.getItem('digiup-theme-mode') as ThemeMode;
    const initialMode = savedMode || 'system';
    setMode(initialMode);

    // Get system preference
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemPrefersDark(mediaQuery.matches);

    // Apply theme
    applyTheme(initialMode, mediaQuery.matches);

    // Listen for system changes
    const handleSystemChange = (e: MediaQueryListEvent) => {
      setSystemPrefersDark(e.matches);
      // If in system mode, apply the change
      const currentMode = localStorage.getItem(
        'digiup-theme-mode',
      ) as ThemeMode;
      if (!currentMode || currentMode === 'system') {
        applyTheme('system', e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const applyTheme = (themeMode: ThemeMode, systemDark: boolean) => {
    const shouldBeDark =
      themeMode === 'dark' || (themeMode === 'system' && systemDark);

    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const cycleMode = () => {
    const modes: ThemeMode[] = ['light', 'dark', 'system'];
    const currentIndex = modes.indexOf(mode);
    const nextMode = modes[(currentIndex + 1) % modes.length];

    setMode(nextMode);
    localStorage.setItem('digiup-theme-mode', nextMode);
    applyTheme(nextMode, systemPrefersDark);
  };

  const Icon = mode === 'system' ? Monitor : mode === 'dark' ? Moon : Sun;
  const label = { system: 'jasny', light: 'ciemny', dark: 'systemowy' }[mode];
  return (
    <button
      onClick={cycleMode}
      className="p-2"
      aria-label={'Przełącz na tryb ' + label}
      title={'Przełącz na tryb ' + label}
    >
      <Icon size={19} />
    </button>
  );
};
export default DarkModeToggle;
