import Station from './Station';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <>
      <section id="home">
        <div className="wrap hero">
          <div className="tag">DigiUp IT Consulting & Solutions</div>
          <h1>
            Dedykowane <br />
            oprogramowanie <br />
            dla <em>produkcji.</em>
          </h1>
          <p>
            Tworzę aplikacje dopasowane do pracy w Twoim zakładzie.
            Integruję je z urządzeniami, których już używasz, i z systemem ERP.
            Dzięki AI szybciej przygotowuję i wdrażam rozwiązania.
          </p>
          <div className="actions">
            <a className="btn" href="#contact">
              Omówmy projekt <ArrowUpRight />
            </a>
            <a className="secondary" href="#cases">
              Zobacz realizacje <ArrowDown />
            </a>
          </div>
        </div>
        <Station />
      </section>
      <div className="metrics">
        <div className="wrap trio">
          <div>
            <strong>
              15<em>+</em>
            </strong>
            <span>
              lat doświadczenia <br />w branży IT
            </span>
          </div>
          <div>
            <strong>
              1–2 <em>tyg.</em>
            </strong>
            <span>
              od pomysłu do <br />
              pierwszego prototypu
            </span>
          </div>
          <div>
            <strong>
              80<em>%</em>
            </strong>
            <span>
              mniej pracy ręcznej <br />
              przy obsłudze zamówień
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
