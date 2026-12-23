import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function DarkModeToggle() {
  const [dark, setDark] = useState(
    document.documentElement.classList.contains('dark'),
  );
  const label = dark ? 'Przełącz na tryb jasny' : 'Przełącz na tryb ciemny';
  function toggle() {
    document.documentElement.classList.toggle('dark', !dark);
    localStorage.setItem('digiup-industrial-theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }
  return (
    <button className="p-2" onClick={toggle} aria-label={label} title={label}>
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
