import { useState, useRef } from 'react';
import {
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

export default function Cases() {
  return (
    <section className="wrap space" id="cases">
      <div className="tag">Realizacje</div>
      <h2>Systemy w praktyce</h2>
      <article className="project">
        <div>
          <div className="tag">01 / System ważeń</div>
          <h3>Od wagi na linii do ERP</h3>
          <p>
            DigiWag łączy ważenie, wydruk etykiet i przesyłanie danych do ERP.
            Po optymalizacji czas wykonania zapytania w teście spadł z 3,35 s do
            0,20 s. Wyniki wszystkich 284 porównanych ważeń były zgodne.
          </p>
        </div>
        <ProjectPreview
          name="DigiWag"
          alt="Stanowisko DigiWag z masą netto, tarą i wyborem asortymentu"
        >
          <Scale />
        </ProjectPreview>
      </article>
      <article className="project">
        <div>
          <div className="tag">02 / Opakowania</div>
          <h3>Dokumentacja PPWR</h3>
          <p>
            Zespół widzi, które warianty pakowania wymagają uzupełnienia. Zmiana
            składu cofa zatwierdzenie, a gotową deklarację można wydrukować po
            polsku lub angielsku.
          </p>
        </div>
        <ProjectPreview
          name="PPWR"
          alt="Widok PPWR z listą indeksów, odbiorcami i zatwierdzeniem opakowania"
        >
          <Packaging />
        </ProjectPreview>
      </article>
      <div className="more">
        <article>
          <div className="tag">03 / E-commerce</div>
          <h3>80% mniej pracy ręcznej</h3>
          <p>
            W ciągu dwóch tygodni połączyłem sklep z ERP. System automatycznie
            importuje zamówienia i sprawdza poprawność danych.
          </p>
        </article>
        <article>
          <div className="tag">04 / Raportowanie</div>
          <h3>Produkcja w czasie rzeczywistym</h3>
          <p>
            Zespół widzi dane z MS SQL i Oracle na jednym ekranie. System
            rozsyła raporty w formatach PDF i Excel.
          </p>
        </article>
      </div>
    </section>
  );
}
