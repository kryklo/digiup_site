import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Synthetic readings for the illustration. No connection to a scale or ERP.
const cycle = 12;
const arrival = 2.8;
const stableAt = 4.2;
const scanStart = 5.2;
const scanEnd = 6.9;
const departure = 9;
const net = 12.48;

function smooth(value: number) {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
}
function loadFraction(t: number) {
  return (
    smooth((t - arrival + 0.65) / 0.65) *
    (1 - smooth((t - departure - 0.6) / 0.8))
  );
}
function reading(t: number) {
  const dt = t - arrival;
  const settling =
    dt > 0 && t < stableAt
      ? 0.65 * Math.sin(dt * 13) * (1 - dt / (stableAt - arrival)) ** 2
      : 0;
  return net * loadFraction(t) + settling;
}

function Carton({ time }: { time: number }) {
  // Perspective along the conveyor, with the station at scale 1.
  const approach = 1 - Math.min(time / arrival, 1);
  const leaving = Math.max(0, (time - departure) / 2.85);
  const scale = 1 - 0.86 * approach ** 1.5 + 3 * leaving ** 2;
  const scan = (time - scanStart) / (scanEnd - scanStart);
  return (
    <g clipPath="url(#behindTerminal)">
      <g
        transform={`translate(325 465) scale(${scale}) translate(-325 -465)`}
        opacity={smooth(time / 0.8)}
      >
        <path
          d="M783 601L950 646 1139 622 930 584Z"
          fill="#050607"
          opacity=".92"
          filter="url(#beam)"
        />
        <path d="M790 481L931 468 1118 478 949 494Z" fill="url(#lid)" />
        <path d="M790 481L949 494V640L790 601Z" fill="url(#side)" />
        <path d="M949 494L1118 478V615L949 640Z" fill="url(#board)" />
        <path
          d="M790 482L949 495 1118 479M949 495V639"
          fill="none"
          stroke="#ffe0ad"
          strokeOpacity=".38"
          strokeWidth="2"
        />
        <path
          d="M846 476L875 473 1050 485V529L1021 532V488Z"
          fill="#d2b68a"
          opacity=".7"
        />
        <path
          d="M860 475L1035 487V530"
          fill="none"
          stroke="#56442c"
          opacity=".5"
        />
        <path d="M859 486L882 488V523L859 518Z" fill="#c6a579" opacity=".8" />
        <g transform="translate(978 546) skewY(-7)" opacity=".92">
          <rect width="111" height="56" rx="2" fill="#eee8d8" />
          <path
            stroke="#181715"
            strokeWidth="32"
            strokeDasharray="2 2 4 2 1 3 2 3 5 1 1 3 2 2 3 4"
            d="M8 23H103"
          />
          <text
            x="55"
            y="50"
            fontSize="10"
            textAnchor="middle"
            fontFamily="monospace"
          >
            DU-01248
          </text>
        </g>
        {scan >= 0 && scan < 1 && (
          <g
            transform={`translate(${scan * 136} ${-scan * 16})`}
            stroke="#14effd"
            fill="none"
            opacity={Math.min(1, scan * 10, (1 - scan) * 10)}
          >
            <use href="#laser" strokeWidth="16" filter="url(#beam)" />
            <use href="#laser" strokeWidth="3" />
          </g>
        )}
      </g>
    </g>
  );
}

const format = (n: number) => n.toFixed(3).replace('.', ',');

export default function Station() {
  const scene = useRef<HTMLDivElement>(null);
  const [paused, pause] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [visible, show] = useState(true);
  const [time, tick] = useState(paused ? stableAt : 0);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => {
      if (preference.matches) pause(true);
    };
    preference.addEventListener('change', stop);
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(scene.current!);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', stop);
    };
  }, []);
  useEffect(() => {
    if (paused || !visible) return;
    let last = performance.now();
    let frame: number;
    function advance(now: number) {
      const delta = now - last;
      if (delta >= 1000 / 40) {
        tick((t) => (t + Math.min(delta, 80) / 1000) % cycle);
        last = now;
      }
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [paused, visible]);

  const t = time;
  const mass = reading(t);
  const tare = 0.5 * loadFraction(t);
  const status =
    t < arrival
      ? 'Wjazd kartonu'
      : t < stableAt
        ? 'Pomiar masy'
        : t < scanStart
          ? 'Odczyt stabilny'
          : t < scanEnd
            ? 'Skanowanie kodu'
            : t < 7.7
              ? 'Kod odczytany'
              : t < departure
                ? 'Zapisano w ERP'
                : t < 10.7
                  ? 'Wyjazd kartonu'
                  : 'Waga gotowa';
  const plotY = (at: number) => (250 - reading(at) * 6.45).toFixed(1);
  const endX = 28 + (444 * t) / cycle;
  const points = Array.from(
    { length: 121 },
    (_, i) =>
      (28 + ((endX - 28) * i) / 120).toFixed(1) + ',' + plotY((t * i) / 120),
  ).join(' ');
  const label = paused
    ? 'Uruchom symulację działania aplikacji'
    : 'Wstrzymaj symulację działania aplikacji';
  return (
    <div className="station" ref={scene}>
      <svg className="factory" viewBox="0 0 1860 846" aria-hidden="true">
        <image href="/linia.webp" width="1860" height="846" />
        <defs>
          <linearGradient id="glass" x2="1" y2="1">
            <stop stopColor="#10282f" />
            <stop offset="1" stopColor="#020b0f" />
          </linearGradient>
          <linearGradient id="trace" x2="0" y2="1">
            <stop stopColor="#14effd" stopOpacity=".4" />
            <stop offset="1" stopColor="#14effd" stopOpacity="0" />
          </linearGradient>
          <filter id="beam" filterUnits="userSpaceOnUse" x="735" y="430" width="510" height="305">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <path id="laser" d="M965 541L965.1 610" />
          <linearGradient id="lid" x2="1" y2=".3">
            <stop stopColor="#9b8566" />
            <stop offset="1" stopColor="#d9c4a4" />
          </linearGradient>
          <linearGradient id="side" x2=".6" y2="1">
            <stop stopColor="#876641" />
            <stop offset="1" stopColor="#493821" />
          </linearGradient>
          <linearGradient id="board" x2="1" y2=".85">
            <stop stopColor="#b48b5e" />
            <stop offset="1" stopColor="#715436" />
          </linearGradient>
          <clipPath id="behindTerminal">
            <path
              clipRule="evenodd"
              d="M0 0H1860V846H0Z M1064 485L1108 135Q1110 112 1137 108L1680 44Q1724 50 1746 95L1730 232L1812 228L1820 432L1725 456L1714 506Q1705 545 1677 542L1570 538L1546 576L1526 589L1525 685L1575 738V764L1497 780V846H1358V729L1407 705L1414 534L1087 522Q1060 516 1064 485Z"
            />
          </clipPath>
        </defs>
        <Carton time={t} />
        <polygon
          points="1151,155 1640,110 1607,470 1116,451"
          fill="url(#glass)"
        />
        <g transform="matrix(.975 -.025 -.1 .87 1151 155)">
          <g fill="#e1faff" fontWeight="650" fontSize="18">
            <text x="28" y="39" fontWeight="800" fontSize="24">
              DigiWag
            </text>
            <circle cx="273" cy="32" r="5" fill="#14effd" />
            <text x="288" y="39">
              {status}
            </text>
            <text
              x="250"
              y="133"
              textAnchor="middle"
              fill="#40f6fa"
              fontWeight="800"
              letterSpacing="-3"
              fontSize="92"
            >
              {format(mass)}
              <tspan fontSize="42" letterSpacing="0">
                {' '}
                kg
              </tspan>
            </text>
            <path
              d="M28 161H472M28 208H472M28 255H472M139 161V255M250 161V255M361 161V255"
              stroke="#28434a"
            />
            <polygon
              points={'28,255 ' + points + ' ' + endX + ',255'}
              fill="url(#trace)"
            />
            <polyline
              points={points}
              fill="none"
              stroke="#14effd"
              strokeWidth="3"
            />
            <circle cx={endX} cy={plotY(t)} r="5" fill="#7dffff" />
            {['Brutto', 'Tara', 'Netto'].map((name, i) => (
              <g key={name} transform={`translate(${28 + i * 160} 286)`}>
                <text fill="#9ab4be">{name}</text>
                <text y="31" fontSize="22">
                  {format([mass + tare, tare, mass][i])} kg
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>
      <button
        className="motion"
        aria-label={label}
        title={label}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />} Symulacja działania aplikacji
      </button>
    </div>
  );
}
