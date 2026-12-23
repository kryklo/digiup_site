import {
  ArrowUpRight,
  ArrowDown,
  Briefcase,
  Timer,
  TrendingDown,
} from 'lucide-react';
import Stack from './Stack';

export default function Hero() {
  return (
    <>
      <section id="home">
        <div className="wrap hero">
          <div className="intro">
            <div className="tag">
              <i /> Oprogramowanie tworzone z AI
            </div>
            <h1>
              Aplikacje dla
              <br />
              <em>produkcji</em>
            </h1>
            <p>
              Dzięki AI szybciej przechodzę od pomysłu do działającej aplikacji.
              Łączę wagi, drukarki i systemy ERP, a z operatorami dopracowuję
              każdy krok obsługi.
            </p>
            <div className="actions">
              <a className="btn" href="#contact">
                Porozmawiajmy <ArrowUpRight />
              </a>
              <a className="btn secondary" href="#cases">
                Zobacz realizacje <ArrowDown />
              </a>
            </div>
          </div>
          <Stack />
        </div>
      </section>
      <div className="metrics">
        <div className="wrap trio">
          <div>
            <Briefcase />
            <strong>15+</strong>
            <span>lat doświadczenia w IT</span>
          </div>
          <div>
            <TrendingDown />
            <strong>80%</strong>
            <span>mniej pracy ręcznej przy zamówieniach</span>
          </div>
          <div>
            <Timer />
            <strong>1–2 tyg.</strong>
            <span>na pierwszy prototyp</span>
          </div>
        </div>
      </div>
    </>
  );
}
