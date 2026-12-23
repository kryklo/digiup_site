import { useState } from 'react';
import {
  Sparkles,
  Workflow,
  BarChart3,
  Code2,
  ArrowUpRight,
  FileText,
  MessagesSquare,
  Database,
} from 'lucide-react';

const offer = [
  {
    icon: Sparkles,
    title: 'Aplikacje tworzone z pomocą AI',
    text: 'Wykorzystuję AI do budowania prototypów, pisania kodu i przygotowania testów. Wspólnie z operatorami sprawdzam obsługę typowych zadań i wyjątków.',
  },
  {
    icon: Workflow,
    title: 'Integracje ERP i KSeF',
    text: 'Łączę ERP z systemami magazynowymi (WMS) i produkcyjnymi (MES). W ramach integracji z KSeF automatyzuję wysyłanie i odbieranie faktur oraz powiadomienia o błędach.',
  },
  {
    icon: Code2,
    title: 'Oprogramowanie stanowisk produkcyjnych',
    text: 'Integruję aplikacje z wagami i drukarkami etykiet. Projektuję ekrany tak, aby prowadziły operatora przez kolejne czynności na linii.',
  },
  {
    icon: BarChart3,
    title: 'Raporty i doradztwo IT',
    text: 'Projektuję raporty z wielu źródeł i pomagam wybrać procesy, które warto zautomatyzować.',
  },
];
const examples = [
  {
    icon: FileText,
    label: 'Dokumenty',
    title: 'Od PDF do zamówienia',
    steps: [
      'Klient przesyła zamówienie jako załącznik do e-maila.',
      'AI odczytuje produkty, ilości i terminy. System sprawdza kody w katalogu.',
      'Pracownik widzi rozbieżności i zatwierdza zapis w ERP.',
    ],
  },
  {
    icon: MessagesSquare,
    label: 'Asystent firmowy',
    title: 'Odpowiedzi z firmowych instrukcji',
    steps: [
      'Pracownik pyta, jak zgłosić reklamację.',
      'Asystent przeszukuje dostępne dla tej osoby procedury.',
      'Zespół dostaje listę kroków i link do źródła. Gdy brakuje informacji, asystent to sygnalizuje.',
    ],
  },
  {
    icon: Database,
    label: 'Integracja z ERP',
    title: 'Status dostawy bez szukania w ERP',
    steps: [
      'Klient pyta o termin realizacji swojego zamówienia.',
      'AI rozpoznaje numer zlecenia. Integracja pobiera aktualny status z ERP.',
      'Opiekun klienta sprawdza przygotowaną odpowiedź i decyduje o wysyłce.',
    ],
  },
];

export default function Services() {
  const [index, select] = useState(0);
  const example = examples[index];
  return (
    <div className="wrap">
      <section className="space" id="services">
        <div className="tag">Oferta</div>
        <h2>Rozwiązania dla Twojego zakładu</h2>
        <div className="cards">
          {offer.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="ai" className="feature">
        <div>
          <div className="tag">AI w praktyce · Przykłady</div>
          <h2>Gdzie warto wykorzystać AI?</h2>
          {examples.map(({ icon: Icon, label }, i) => (
            <button
              key={label}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h3>{example.title}</h3>
          <ol>
            {example.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <a href="#contact">
            Omówmy Twój proces <ArrowUpRight />
          </a>
        </div>
      </section>
    </div>
  );
}
