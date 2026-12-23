import { Database, Workflow, BarChart3 } from 'lucide-react';

const plate =
  'M294 14 Q330 -6 366 14 L522 99 Q558 119 522 139 L366 224 Q330 244 294 224 L138 139 Q102 119 138 99Z';
const edge =
  'M120 119V146Q120 156 138 166L294 251Q330 271 366 251L522 166Q540 156 540 146V119L330 213Z';
const routes = [
  'M-60 105L86 185H164L330 275',
  'M30 60L220 164',
  'M-30 325H75L264 222',
  'M28 479L165 404V360L253 312',
  'M45 530L192 450H268L385 386',
  'M700 54L566 127V174L420 254',
  'M708 162H635L465 255',
  'M409 286L530 352H630L745 415',
  'M445 341L682 470',
  'M360 373V422L520 510',
];

export default function Stack() {
  return (
    <svg viewBox="0 0 660 530" className="stack" aria-hidden="true">
      <defs>
        <linearGradient id="glass" x2="1" y2=".6">
          <stop stopColor="#85bbff" />
          <stop offset=".37" stopColor="white" />
          <stop offset=".8" stopColor="#b5d7ff" />
          <stop offset="1" stopColor="#518cff" />
        </linearGradient>
        <linearGradient id="rim">
          {[
            '#306aff',
            '#dbfaff',
            '#609dff',
            '#b4dfff',
            '#fff',
            '#68aaff',
            '#1757eb',
            '#99edff',
            '#2455fa',
          ].map((c, i) => (
            <stop
              key={i}
              offset={[0, 0.03, 0.13, 0.45, 0.5, 0.55, 0.88, 0.97, 1][i]}
              stopColor={c}
            />
          ))}
        </linearGradient>
        <linearGradient id="blue" x1="0" x2=".95" y2=".42">
          <stop stopColor="#78edff" />
          <stop offset=".38" stopColor="#438fff" />
          <stop offset=".76" stopColor="#1858ff" />
          <stop offset="1" stopColor="#152edf" />
        </linearGradient>
        <linearGradient id="deep">
          <stop stopColor="#0955fa" />
          <stop offset=".04" stopColor="#81ddff" />
          <stop offset=".1" stopColor="#328aff" />
          <stop offset=".45" stopColor="#1548ed" />
          <stop offset=".5" stopColor="#4286ff" />
          <stop offset=".57" stopColor="#0d3de0" />
          <stop offset=".95" stopColor="#021cb6" />
          <stop offset="1" stopColor="#3e9dff" />
        </linearGradient>
        <filter id="blur" x="-60%" y="-100%" width="220%" height="300%">
          <feGaussianBlur stdDeviation="17" />
        </filter>
        <pattern width="36" height="20" id="grid" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L36 20M0 20L36 0"
            stroke="#699aff"
            opacity=".27"
            strokeWidth=".8"
          />
        </pattern>
      </defs>
      <g fill="none" stroke="#609cff" strokeWidth="1.5">
        {routes.map((d) => (
          <path key={d} d={d} opacity=".53" />
        ))}
      </g>
      {[
        [86, 185],
        [75, 325],
        [165, 404],
        [268, 450],
        [566, 127],
        [635, 162],
        [630, 352],
        [360, 422],
        [573, 411],
        [122, 110],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="10" fill="#438aff" opacity=".14" />
          <circle cx={x} cy={y} r="5" stroke="white" fill="#377cff" />
        </g>
      ))}
      {[220, 140, 60].map((y, i) => (
        <g key={y} transform={'translate(0 ' + y + ')'}>
          <path
            d={plate}
            transform="translate(0 53)"
            filter="url(#blur)"
            fill="#1342d9"
            opacity={i ? 0.67 : 0.37}
          />
          <path
            d={edge}
            fill={i === 2 ? 'url(#deep)' : 'url(#rim)'}
            stroke="#a9dbff"
          />
          <path
            d={plate}
            fill={i === 2 ? 'url(#blue)' : 'url(#glass)'}
            stroke="white"
            strokeWidth="2"
          />
          {i !== 2 && <path d={plate} fill="url(#grid)" />}
          <path
            d={plate}
            transform="translate(16.5 6) scale(.95)"
            fill="none"
            stroke="white"
            opacity=".55"
          />
          {[0, 1, 2].map((n) => (
            <circle
              key={n}
              cx={477 + n * 12}
              cy={178 - n * 6.5}
              r="3.3"
              fill="#eaffff"
            />
          ))}
        </g>
      ))}
      <text
        x="330"
        y="215"
        textAnchor="middle"
        fill="white"
        fontSize="130"
        fontWeight="800"
        letterSpacing="-6"
        transform="translate(0 43) scale(1 .76)"
      >
        AI
      </text>
      {[Database, Workflow, BarChart3].map((Icon, i) => (
        <g
          key={i}
          transform={
            ['translate(86 129)', 'translate(570 241)', 'translate(107 365)'][i]
          }
        >
          <rect
            x="-40"
            y="-29"
            width="80"
            height="80"
            rx="22"
            fill="#2460ed"
            opacity=".28"
            filter="url(#blur)"
          />
          <rect
            x="-40"
            y="-35"
            width="80"
            height="80"
            rx="22"
            fill="url(#glass)"
          />
          <rect
            x="-40"
            y="-40"
            width="80"
            height="80"
            rx="22"
            fill="#f7fbff"
            stroke="white"
            strokeWidth="2"
          />
          <Icon x="-21" y="-21" size={42} strokeWidth={1.8} color="#2462fb" />
        </g>
      ))}
    </svg>
  );
}
