import { useState, useRef } from 'react';
import {
  ArrowUpRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
  PlayCircle,
  Image,
  Weight,
  Package,
  CheckCircle2,
  RefreshCcw,
} from 'lucide-react';

function Scale() {
  const [tare, setTare] = useState(500);
  return (
    <div className="panel">
      <div className="panelTop">
        <Weight /> DigiWag <small>Demo · Linia 01</small>
      </div>
      <div className="panelBody">
        <div className="readout">
          <span>Masa netto</span>
          <strong aria-live="polite">
            {((12980 - tare) / 1000).toFixed(3).replace('.', ',')}{' '}
            <small>kg</small>
          </strong>
        </div>
        <div className="line">
          <span>Brutto</span>
          <b>12,980 kg</b>
        </div>
        <div className="line">
          <span>Tara</span>
          <div>
            {[0, 500, 1000].map((g) => (
              <button
                key={g}
                aria-pressed={tare === g}
                onClick={() => setTare(g)}
              >
                {g} g
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Packaging() {
  const [approved, approve] = useState(true);
  const [film, setFilm] = useState(false);
  return (
    <div className="panel">
      <div className="panelTop">
        <Package /> PPWR <small>Demo · Indeks 1024</small>
      </div>
      <div className="panelBody">
        <div className="line">
          <b>Skład opakowania</b>
          <span>Gramatura</span>
        </div>
        <div className="line">
          Karton <b>320 g</b>
        </div>
        <label className="line">
          <span>
            <input
              type="checkbox"
              checked={film}
              onChange={() => {
                setFilm(!film);
                approve(false);
              }}
            />{' '}
            Folia ochronna
          </span>
          <b>{film ? '15 g' : '—'}</b>
        </label>
        <div className="line" aria-live="polite">
          {approved ? (
            <>
              <CheckCircle2 /> Zatwierdzono
            </>
          ) : (
            <>
              <RefreshCcw /> Do weryfikacji{' '}
              <button onClick={() => approve(true)}>Zatwierdź</button>
            </>
          )}
          <b>{film ? 335 : 320} g</b>
        </div>
      </div>
    </div>
  );
}

function ProjectPreview({
  name,
  alt,
  children,
}: {
  name: string;
  alt: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [demo, setDemo] = useState(false);
  const [zoom, setZoom] = useState(false);
  const src = '/' + name.toLowerCase() + '-demo.png';
  const open = () => dialog.current?.showModal();
  return (
    <div className="preview">
      {demo ? (
        children
      ) : (
        <button
          className="screen"
          aria-label={'Powiększ zrzut ekranu ' + name}
          onClick={open}
        >
          <img src={src} width="1600" height="1000" loading="lazy" alt={alt} />
          <span>
            <Maximize2 size={18} />
          </span>
        </button>
      )}
      <div className="previewBar">
        <span>{demo ? 'Symulacja' : 'Zrzut ekranu'} · dane demo</span>
        <button onClick={() => setDemo(!demo)}>
          {demo ? (
            <>
              <Image size={17} />
              Pokaż ekran
            </>
          ) : (
            <>
              <PlayCircle size={17} />
              Wypróbuj demo
            </>
          )}
        </button>
      </div>
      <dialog
        aria-label={'Zrzut ekranu ' + name}
        ref={dialog}
        onClose={() => setZoom(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="viewerBar">
          <strong>{name} · dane demo</strong>
          <button
            aria-label={zoom ? 'Dopasuj do okna' : 'Rozmiar oryginalny'}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            aria-label="Zamknij podgląd"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="viewport">
          <img
            className={zoom ? 'original' : ''}
            src={src}
            loading="lazy"
            alt={alt}
            onClick={() => setZoom(!zoom)}
          />
        </div>
      </dialog>
    </div>
  );
}

function Solution({ title, children }: { title: string; children: React.ReactNode }) {
  const panel = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="secondary solutionLink" aria-haspopup="dialog"
        onClick={() => {
          panel.current?.showModal();
          if (panel.current) panel.current.scrollTop = 0;
        }}>
        Poznaj rozwiązanie <ArrowUpRight />
      </button>
      <dialog className="solution" ref={panel} aria-label={title}
        onClick={event => {
          if (event.target === panel.current) panel.current.close();
        }}>
        <div>
          <div className="viewerBar">
            <strong>DigiUp / Realizacje</strong>
            <button aria-label="Zamknij opis" onClick={() => panel.current?.close()}><X /></button>
          </div>
          <div className="solutionBody">
            <h3>{title}</h3>
            {children}
          </div>
        </div>
      </dialog>
    </>
  );
}

const weighing = {
  name: 'DigiWag',
  alt: 'Stanowisko DigiWag z masą netto, tarą i wyborem asortymentu',
};
const packaging = {
  name: 'PPWR',
  alt: 'Widok PPWR z listą indeksów, odbiorcami i zatwierdzeniem opakowania',
};
const wagTitle = 'DigiWag – system obsługi ważeń produkcyjnych';
const ppwrTitle = 'PPWR – system zarządzania dokumentacją opakowaniową';

export default function Cases() {
  return (
    <section className="wrap space" id="cases">
      <div className="tag">Realizacje</div>
      <h2>Od problemu biznesowego do dedykowanego systemu</h2>
      <p className="caseIntro">
        Zaczynam od rozmowy z osobami, które będą korzystać z aplikacji.
        Z pomocą AI szybciej przygotowuję prototyp, a potem wspólnie z zespołem
        sprawdzam go w codziennych sytuacjach i dopracowuję szczegóły.
      </p>
      <article className="project">
        <div>
          <div className="tag">01 / Produkcja</div>
          <h3>{wagTitle}</h3>
          <p>
            Operator waży produkt i drukuje etykietę na jednym stanowisku.
            DigiWag łączy wagę, drukarkę i system ERP, dzięki czemu wynik trafia
            do dokumentacji produkcji bez ręcznego przepisywania.
          </p>
          <Solution title={wagTitle}>
            <p>
              Na jednej linii sposób ważenia może się różnić w zależności od produktu.
              Na ekranie dotykowym operator wybiera asortyment, sprawdza masę
              i zatwierdza ważenie. Gdy coś się nie zgadza, może zareagować
              od razu przy stanowisku.
            </p>
            <ProjectPreview {...weighing}><Scale /></ProjectPreview>
            <h4>Praca na stanowisku</h4>
            <ul>
              <li>Różne scenariusze ważenia dopasowane do przebiegu produkcji.</li>
              <li>Wielojęzyczny interfejs dotykowy dla operatorów.</li>
              <li>Odczyt wyniku z wagi i wydruk etykiety.</li>
            </ul>
            <h4>Kontrola przebiegu produkcji</h4>
            <ul>
              <li>Sprawdzanie poprawności danych i obsługa nietypowych sytuacji.</li>
              <li>Zarządzanie transakcjami i wgląd w historię ważeń.</li>
              <li>Automatyczne przekazywanie danych do ERP.</li>
            </ul>
          </Solution>
        </div>
        <ProjectPreview {...weighing}><Scale /></ProjectPreview>
      </article>
      <article className="project">
        <div>
          <div className="tag">02 / Opakowania</div>
          <h3>{ppwrTitle}</h3>
          <p>
            Ten sam produkt może być pakowany inaczej dla każdego odbiorcy.
            System porządkuje te warianty, oblicza zużycie materiałów i pomaga
            przygotować dokumentację na potrzeby unijnego rozporządzenia PPWR.
          </p>
          <Solution title={ppwrTitle}>
            <p>
              Gdy odbiorca zmienia wymagania dotyczące opakowania, zespół
              sprawdza, jak wpłynie to na zużycie materiałów. Widzi też,
              których danych brakuje do przygotowania deklaracji.
            </p>
            <ProjectPreview {...packaging}><Packaging /></ProjectPreview>
            <h4>Opakowania i materiały</h4>
            <ul>
              <li>Połączenie z firmowym systemem ERP.</li>
              <li>Osobne warianty pakowania dla produktów i kontrahentów.</li>
              <li>Lista elementów każdego opakowania i ich skład materiałowy.</li>
              <li>Obliczanie zużycia poszczególnych materiałów.</li>
            </ul>
            <h4>Przygotowanie dokumentacji</h4>
            <ul>
              <li>Wskazywanie braków i wariantów wymagających ponownego sprawdzenia.</li>
              <li>Generowanie deklaracji po polsku i angielsku.</li>
              <li>Zarządzanie użytkownikami i ich uprawnieniami.</li>
            </ul>
          </Solution>
        </div>
        <ProjectPreview {...packaging}><Packaging /></ProjectPreview>
      </article>
      <div className="more">
        <article>
          <div className="tag">03 / E-commerce</div>
          <h3>80% mniej pracy ręcznej</h3>
          <p>Połączenie sklepu z ERP ograniczyło ręczną pracę przy obsłudze zamówień.</p>
          <Solution title="Obsługa zamówień ze sklepu internetowego">
            <p>Pracownicy przepisywali zamówienia ze sklepu do systemu firmowego. W ciągu dwóch tygodni połączyłem sklep z ERP.</p>
            <h4>Co zmieniło się w pracy zespołu?</h4>
            <p>Zamówienia trafiają do ERP automatycznie. System sprawdza poprawność danych, a pracownicy mogą skupić się na zamówieniach wymagających ich uwagi.</p>
          </Solution>
        </article>
        <article>
          <div className="tag">04 / Raportowanie</div>
          <h3>Produkcja w czasie rzeczywistym</h3>
          <p>Zespół śledzi przebieg produkcji na jednym ekranie i otrzymuje gotowe raporty.</p>
          <Solution title="Produkcja w czasie rzeczywistym">
            <p>Żeby ocenić sytuację na produkcji, trzeba było zestawiać informacje z różnych systemów. Teraz zespół widzi aktualne dane obok siebie.</p>
            <h4>Jak zespół korzysta z raportów?</h4>
            <p>Pracownicy mogą na bieżąco sprawdzać wyniki na ekranie. System rozsyła też gotowe zestawienia do wydruku lub dalszej pracy w arkuszu.</p>
          </Solution>
        </article>
      </div>
    </section>
  );
}
