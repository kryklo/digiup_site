import { useState } from 'react';

const key = 'digiup-cookie-consent';
export default function CookieConsent() {
  const [visible, show] = useState(!localStorage.getItem(key));
  function choose(type: string) {
    localStorage.setItem(
      key,
      JSON.stringify({ type, timestamp: new Date().toISOString() }),
    );
    show(false);
  }
  if (!visible) return null;
  return (
    <aside
      aria-label="Ustawienia cookies"
      className="fixed bottom-0 inset-x-0 z-50 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg"
    >
      <div className="wrap flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-3 text-sm">
        <p className="mr-auto">
          Strona zapisuje wybór motywu i ustawienia cookies w przeglądarce.
        </p>
        <button onClick={() => choose('rejected')} className="underline">
          Odrzuć opcjonalne
        </button>
        <button
          onClick={() => choose('all')}
          className="rounded-lg bg-[var(--cyan)] px-4 py-2 text-black"
        >
          Akceptuj wszystkie
        </button>
      </div>
    </aside>
  );
}
