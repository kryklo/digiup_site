import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src="/WordpressTransparent.png" alt="" className="dark:hidden" />
          <img
            src="/WordpressTransparentDarkMode.png"
            alt=""
            className="hidden dark:block"
          />
          DigiUp
        </a>
        <nav id="menu" className={open ? 'opened' : ''}>
          {Object.entries({
            services: 'Oferta',
            ai: 'AI w praktyce',
            cases: 'Realizacje',
            process: 'Współpraca',
            about: 'O mnie',
          }).map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <DarkModeToggle />
        <a className="btn" href="#contact" onClick={() => setOpen(false)}>
          Kontakt <ArrowUpRight />
        </a>
        <button
          className="hamburger"
          aria-controls="menu"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
