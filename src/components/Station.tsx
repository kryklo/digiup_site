import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Synthetic readings for the illustration. No connection to a scale or ERP.
const loads = [12.48, 14.32, 11.76, 13.15];
const cycle = 6;
function reading(seconds: number) {
  const index = Math.floor(seconds / cycle);
  const target = loads[index % loads.length];
  const previous = loads[(index + loads.length - 1) % loads.length];
  const t = seconds % cycle;
  if (t < 1) return previous;
  const k = Math.min(1, (t - 1) / 1.4);
  return (
    previous +
    (target - previous) * k * k * (3 - 2 * k) +
    Math.sin(k * 14) * 0.24 * (1 - k)
  );
}
const format = (n: number) => n.toFixed(3).replace('.', ',');

export default function Station() {
  const scene = useRef<HTMLDivElement>(null);
  const [paused, pause] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [visible, show] = useState(true);
  const [time, tick] = useState(cycle * 2);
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
    const id = window.setInterval(() => tick((t) => t + 0.05), 50);
    return () => clearInterval(id);
  }, [paused, visible]);

  const t = time % cycle;
  const mass = reading(time);
  const points = Array.from({ length: 101 }, (_, i) => {
    const at = time - (100 - i) * 0.065;
    return (
      28 +
      i * 4.44 +
      ',' +
      (
        208 -
        (reading(at) - 13) * 22 +
        Math.sin(at * 8) * 2 +
        Math.cos(at * 19)
      ).toFixed(1)
    );
  }).join(' ');
  const scan = Math.min(t / 2.5, 1);
  const label = paused
    ? 'Uruchom animację ważenia'
    : 'Wstrzymaj animację ważenia';
  return (
    <div className="station" ref={scene}>
      <svg className="factory" viewBox="0 0 1860 846" aria-hidden="true">
        <image href="/stanowisko.webp" width="1860" height="846" />
        <defs>
          <linearGradient id="glass" x2="1" y2="1">
            <stop stopColor="#10282f" />
            <stop offset="1" stopColor="#020b0f" />
          </linearGradient>
          <linearGradient id="trace" x2="0" y2="1">
            <stop stopColor="#14effd" stopOpacity=".4" />
            <stop offset="1" stopColor="#14effd" stopOpacity="0" />
          </linearGradient>
          <filter id="beam" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <path id="laser" d="M898 488L841 501V616" />
        </defs>
        <g
          transform={`translate(${scan * 218} ${scan * 5})`}
          stroke="#14effd"
          fill="none"
          opacity={Math.min(1, t * 4, Math.max(0, (2.5 - t) * 4))}
        >
          <use href="#laser" strokeWidth="18" filter="url(#beam)" />
          <use href="#laser" strokeWidth="3" />
        </g>
        <polygon
          points="1151,155 1640,110 1607,470 1116,451"
          fill="url(#glass)"
        />
        <g transform="matrix(.975 -.025 -.1 .87 1151 155)">
          <g fill="#e1faff" fontWeight="650" fontSize="18">
            <text x="28" y="39" fontWeight="800" fontSize="24">
              DigiWag
            </text>
            <circle cx="308" cy="32" r="5" fill="#14effd" />
            <text x="323" y="39">
              {t < 2.5
                ? 'Pomiar masy'
                : t < 4
                  ? 'Odczyt stabilny'
                  : 'Zapisano w ERP'}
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
              points={'28,255 ' + points + ' 472,255'}
              fill="url(#trace)"
            />
            <polyline
              points={points}
              fill="none"
              stroke="#14effd"
              strokeWidth="3"
            />
            <circle
              cx="472"
              cy={points.split(' ').pop()?.split(',')[1]}
              r="5"
              fill="#7dffff"
            />
            {['Brutto', 'Tara', 'Netto'].map((name, i) => (
              <g key={name} transform={`translate(${28 + i * 160} 286)`}>
                <text fill="#9ab4be">{name}</text>
                <text y="31" fontSize="22">
                  {format([mass + 0.5, 0.5, mass][i])} kg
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
        {paused ? <Play size={16} /> : <Pause size={16} />} Symulacja
      </button>
    </div>
  );
}
