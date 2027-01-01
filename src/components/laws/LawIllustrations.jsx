/**
 * Custom Swiss-editorial diagrammatic SVG illustrations for The 11 Laws of Marketing.
 * Palette strictly scoped to the playbook edition:
 *   Ivory #F7F5EE | Paper #FFFFFF | Ink #171717 | Muted #626262
 *   Vermilion #E45C32 | Sage #DCE8CF
 */

const INK = '#171717';
const MUTED = '#626262';
const VERMILION = '#E45C32';
const SAGE = '#DCE8CF';
const IVORY = '#F7F5EE';
const WHITE = '#FFFFFF';
const RULE = 'rgba(23,23,23,0.16)';

function DotGrid({ id }) {
  return (
    <defs>
      <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="0.9" fill="rgba(23,23,23,0.09)" />
      </pattern>
    </defs>
  );
}

export function HeroOfferDiagram({ alt }) {
  return (
    <svg
      viewBox="0 0 560 320"
      className="w-full h-auto block"
      role="img"
      aria-label={alt}
    >
      <DotGrid id="hero-dots" />
      <rect width="560" height="320" rx="12" fill={WHITE} stroke={RULE} strokeWidth="1.2" />
      <rect x="0" y="0" width="560" height="320" rx="12" fill="url(#hero-dots)" />

      {/* Center divider */}
      <line x1="280" y1="24" x2="280" y2="296" stroke={RULE} strokeWidth="1" strokeDasharray="4 5" />

      {/* Left: Good Offer, Invisible */}
      <text x="32" y="42" fontSize="10" fontFamily="monospace" letterSpacing="1.6" fill={MUTED}>
        GOOD OFFER · NO CLARITY
      </text>

      {/* Cluttered fog blocks hiding the offer */}
      <rect x="44" y="96" width="176" height="128" rx="8" fill={IVORY} stroke={RULE} strokeWidth="1" />
      <rect x="64" y="114" width="110" height="10" rx="2" fill="rgba(23,23,23,0.08)" />
      <rect x="64" y="132" width="136" height="8" rx="2" fill="rgba(23,23,23,0.06)" />
      <rect x="64" y="148" width="90" height="8" rx="2" fill="rgba(23,23,23,0.06)" />
      <rect x="96" y="176" width="76" height="34" rx="6" fill={WHITE} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="134" cy="193" r="4" fill={MUTED} opacity="0.55" />

      {/* Passing arrow — misses audience */}
      <path d="M52 256 H228" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 4" opacity="0.6" />
      <circle cx="236" cy="256" r="10" fill={IVORY} stroke={MUTED} strokeWidth="1" />
      <circle cx="236" cy="256" r="2.5" fill={MUTED} />
      <text x="32" y="286" fontSize="11" fontFamily="sans-serif" fill={MUTED}>
        Same value — scrolled past
      </text>

      {/* Right: Framed & Marketed */}
      <text x="312" y="42" fontSize="10" fontFamily="monospace" letterSpacing="1.6" fill={VERMILION} fontWeight="600">
        SAME OFFER · FRAMED CLEARLY
      </text>

      {/* Focused resonance frame */}
      <rect x="316" y="90" width="166" height="136" rx="10" fill={SAGE} opacity="0.55" />
      <rect x="328" y="102" width="142" height="112" rx="8" fill={WHITE} stroke={INK} strokeWidth="1.5" />
      {/* Signal beam */}
      <rect x="346" y="120" width="44" height="6" rx="2" fill={VERMILION} />
      <rect x="346" y="138" width="104" height="12" rx="2" fill={INK} />
      <rect x="346" y="158" width="84" height="7" rx="2" fill="rgba(23,23,23,0.22)" />
      <rect x="346" y="178" width="76" height="22" rx="11" fill={VERMILION} />
      <path d="M376 189 h16 m-5 -4 l5 4 l-5 4" stroke={WHITE} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* Direct connection line to audience */}
      <line x1="470" y1="158" x2="508" y2="158" stroke={INK} strokeWidth="1.5" />
      <polygon points="506,153 515,158 506,163" fill={INK} />
      <circle cx="527" cy="158" r="11" fill={INK} />
      <circle cx="527" cy="158" r="3.5" fill={VERMILION} />

      {/* Aligned metric markers — conceptual only */}
      <g transform="translate(316,246)">
        <rect x="0" y="0" width="58" height="20" rx="10" fill={IVORY} stroke={INK} strokeWidth="1" />
        <text x="29" y="13.5" fontSize="9" fontFamily="monospace" fill={INK} textAnchor="middle">NOTICE</text>
        <rect x="68" y="0" width="56" height="20" rx="10" fill={SAGE} stroke={INK} strokeWidth="1" />
        <text x="96" y="13.5" fontSize="9" fontFamily="monospace" fill={INK} textAnchor="middle">TRUST</text>
        <rect x="134" y="0" width="54" height="20" rx="10" fill={VERMILION} />
        <text x="161" y="13.5" fontSize="9" fontFamily="monospace" fill={WHITE} textAnchor="middle">ACT</text>
      </g>
      <text x="312" y="286" fontSize="11" fontFamily="sans-serif" fill={INK} fontWeight="500">
        Clear framing — understood &amp; acted on
      </text>
    </svg>
  );
}

function AttentionDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <DotGrid id="dot-01" />
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />
      <rect width="420" height="260" rx="10" fill="url(#dot-01)" />
      {/* Background muted feed posts */}
      {[
        [28, 28], [160, 28], [292, 28],
        [28, 138], [292, 138],
      ].map(([x, y], i) => (
        <g key={i} opacity="0.55">
          <rect x={x} y={y} width="100" height="90" rx="6" fill={IVORY} stroke={RULE} strokeWidth="1" />
          <rect x={x + 12} y={y + 12} width="76" height="44" rx="4" fill="rgba(23,23,23,0.06)" />
          <rect x={x + 12} y={y + 66} width="54" height="6" rx="2" fill="rgba(23,23,23,0.1)" />
          <rect x={x + 12} y={y + 76} width="34" height="5" rx="2" fill="rgba(23,23,23,0.07)" />
        </g>
      ))}
      {/* Highlighted standout creative */}
      <g className="law-anim-pop">
        <rect x="148" y="122" width="124" height="114" rx="10" fill={SAGE} opacity="0.45" />
        <rect x="154" y="128" width="112" height="102" rx="8" fill={VERMILION} stroke={INK} strokeWidth="1.6" />
        <circle cx="210" cy="168" r="20" fill={WHITE} />
        <polygon points="205,159 221,168 205,177" fill={INK} />
        <rect x="170" y="202" width="80" height="6" rx="2" fill={WHITE} />
        <rect x="184" y="213" width="52" height="5" rx="2" fill="rgba(255,255,255,0.65)" />
      </g>
      {/* Focal cue with crisp label pill */}
      <rect x="166" y="64" width="88" height="20" rx="10" fill={WHITE} stroke={INK} strokeWidth="1" />
      <text x="210" y="77.5" fontSize="9" fontFamily="monospace" fontWeight="600" fill={INK} textAnchor="middle" letterSpacing="1.2">
        FIRST 3 SEC
      </text>
      <line x1="210" y1="84" x2="210" y2="114" stroke={INK} strokeWidth="1.5" />
      <polygon points="205,112 210,120 215,112" fill={INK} />
    </svg>
  );
}

function RelevanceDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />
      {/* Top: generic message */}
      <text x="28" y="34" fontSize="9" fontFamily="monospace" letterSpacing="1.4" fill={MUTED}>
        GENERIC
      </text>
      <rect x="28" y="48" width="110" height="36" rx="18" fill={IVORY} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      <text x="83" y="70" fontSize="10" fontFamily="sans-serif" fill={MUTED} textAnchor="middle">
        For everyone
      </text>
      {[52, 66, 80].map((y, i) => (
        <line key={i} x1="146" y1={y} x2="255" y2={y + (i - 1) * 16} stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
      ))}
      {[36, 66, 96].map((cy, i) => (
        <circle key={i} cx="280" cy={cy} r="9" fill={IVORY} stroke={MUTED} strokeWidth="1" opacity="0.55" />
      ))}
      <text x="306" y="70" fontSize="10" fontFamily="sans-serif" fill={MUTED}>Ignored</text>

      <line x1="28" y1="128" x2="392" y2="128" stroke={RULE} strokeWidth="1" />

      {/* Bottom: relevant message */}
      <text x="28" y="156" fontSize="9" fontFamily="monospace" letterSpacing="1.4" fill={VERMILION} fontWeight="600">
        RELEVANT
      </text>
      <rect x="28" y="170" width="124" height="40" rx="20" fill={INK} />
      <text x="90" y="194" fontSize="10" fontFamily="sans-serif" fill={WHITE} textAnchor="middle">
        Specific need
      </text>
      <line x1="158" y1="190" x2="262" y2="190" stroke={VERMILION} strokeWidth="2" />
      <polygon points="259,184 269,190 259,196" fill={VERMILION} />
      <circle cx="286" cy="190" r="18" fill={SAGE} />
      <circle cx="286" cy="190" r="10" fill={VERMILION} stroke={INK} strokeWidth="1.4" />
      <circle cx="286" cy="190" r="3" fill={WHITE} />
      <text x="316" y="194" fontSize="10" fontFamily="sans-serif" fill={INK} fontWeight="600">Connects</text>
      <text x="28" y="236" fontSize="9.5" fontFamily="monospace" fill={MUTED}>
        Right message → Right moment → Right person
      </text>
    </svg>
  );
}

function EmotionDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />
      <line x1="210" y1="24" x2="210" y2="236" stroke={RULE} strokeWidth="1" strokeDasharray="4 4" />

      {/* Left: specs */}
      <text x="32" y="42" fontSize="9" fontFamily="monospace" letterSpacing="1.4" fill={MUTED}>
        FEATURES ONLY
      </text>
      <rect x="32" y="64" width="146" height="122" rx="6" fill={IVORY} stroke={RULE} strokeWidth="1" />
      {[84, 108, 132, 156].map((y, i) => (
        <g key={i}>
          <rect x="46" y={y} width="32" height="8" rx="2" fill="rgba(23,23,23,0.18)" />
          <rect x="88" y={y} width={68 - i * 10} height="8" rx="2" fill="rgba(23,23,23,0.08)" />
        </g>
      ))}
      <text x="105" y="218" fontSize="10.5" fontFamily="sans-serif" fill={MUTED} textAnchor="middle">
        Easy to forget
      </text>

      {/* Right: emotional resonance */}
      <text x="236" y="42" fontSize="9" fontFamily="monospace" letterSpacing="1.4" fill={VERMILION} fontWeight="600">
        MEANING + FEELING
      </text>
      <circle cx="315" cy="126" r="64" fill={SAGE} opacity="0.45" />
      <circle cx="315" cy="126" r="46" fill={SAGE} opacity="0.7" />
      <circle cx="315" cy="126" r="28" fill={VERMILION} stroke={INK} strokeWidth="1.5" />
      {/* Minimal geometric gift/spark emblem */}
      <path d="M315 112 v28 M301 126 h28" stroke={WHITE} strokeWidth="2" strokeLinecap="round" />
      <circle cx="315" cy="126" r="4" fill={INK} />
      <text x="315" y="218" fontSize="10.5" fontFamily="sans-serif" fill={INK} fontWeight="600" textAnchor="middle">
        Worth remembering
      </text>
    </svg>
  );
}

function FrictionDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />

      {/* Top: 6-step winding maze */}
      <text x="28" y="34" fontSize="9" fontFamily="monospace" letterSpacing="1.4" fill={MUTED}>
        6 STEPS · HIGH FRICTION
      </text>
      <path
        d="M42 74 H102 V102 H164 V64 H228 V102 H292 V74 H362"
        fill="none"
        stroke={MUTED}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {[
        [42, 74], [102, 74], [164, 102], [228, 64], [292, 102], [362, 74],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="10" fill={IVORY} stroke={MUTED} strokeWidth="1.2" />
          <text x={cx} y={cy + 3.5} fontSize="8.5" fontFamily="monospace" fill={MUTED} textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
      <text x="228" y="49" fontSize="8.5" fontFamily="monospace" fill={VERMILION} textAnchor="middle">
        drop-off
      </text>

      <line x1="28" y1="136" x2="392" y2="136" stroke={RULE} strokeWidth="1" />

      {/* Bottom: 3-step direct path */}
      <text x="28" y="164" fontSize="9" fontFamily="monospace" letterSpacing="1.4" fill={VERMILION} fontWeight="600">
        3 STEPS · LOW FRICTION
      </text>
      <line x1="68" y1="202" x2="352" y2="202" stroke={INK} strokeWidth="2.2" className="law-anim-line" />
      {[
        { x: 68, label: 'SEE', fill: SAGE, ink: INK },
        { x: 210, label: 'TAP', fill: WHITE, ink: INK },
        { x: 352, label: 'DONE', fill: VERMILION, ink: WHITE },
      ].map((step) => (
        <g key={step.label}>
          <circle cx={step.x} cy="202" r="20" fill={step.fill} stroke={INK} strokeWidth="1.5" />
          <text x={step.x} y="205.5" fontSize="8.5" fontFamily="monospace" fontWeight="600" fill={step.ink} textAnchor="middle">
            {step.label}
          </text>
        </g>
      ))}
      <text x="210" y="242" fontSize="9.5" fontFamily="sans-serif" fill={MUTED} textAnchor="middle">
        Remove one unnecessary step today
      </text>
    </svg>
  );
}

function UrgencyDiagram() {
  const slots = Array.from({ length: 15 });
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />

      {/* Calendar frame */}
      <rect x="64" y="34" width="292" height="192" rx="10" fill={IVORY} stroke={INK} strokeWidth="1.5" />
      <rect x="64" y="34" width="292" height="36" rx="10" fill={INK} />
      <rect x="64" y="56" width="292" height="14" fill={INK} />
      <text x="84" y="57" fontSize="10" fontFamily="monospace" letterSpacing="1.5" fill={WHITE}>
        BATCH CAPACITY · PRE-ORDERS
      </text>
      <circle cx="332" cy="52" r="4" fill={VERMILION} />

      {/* 15 capacity slots: 11 filled, 3 open, 1 real closing date */}
      {slots.map((_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = 86 + col * 52;
        const y = 88 + row * 40;
        const isFilled = i < 11;
        const isCutoff = i === 14;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="40"
              height="28"
              rx="5"
              fill={isCutoff ? VERMILION : isFilled ? SAGE : WHITE}
              stroke={isCutoff ? INK : isFilled ? 'rgba(23,23,23,0.3)' : INK}
              strokeWidth={isCutoff ? 1.5 : 1}
              strokeDasharray={!isFilled && !isCutoff ? '3 3' : undefined}
            />
            {isFilled && (
              <line x1={x + 12} y1={y + 14} x2={x + 28} y2={y + 14} stroke={INK} strokeWidth="1.2" opacity="0.45" />
            )}
            {isCutoff && (
              <text x={x + 20} y={y + 17.5} fontSize="8" fontFamily="monospace" fontWeight="700" fill={WHITE} textAnchor="middle">
                END
              </text>
            )}
          </g>
        );
      })}

      {/* Legend */}
      <g transform="translate(86,210)">
        <rect x="0" y="-7" width="10" height="8" rx="2" fill={SAGE} stroke={INK} strokeWidth="0.6" />
        <text x="15" y="0" fontSize="8.5" fontFamily="monospace" fill={MUTED}>Booked</text>
        <rect x="68" y="-7" width="10" height="8" rx="2" fill={WHITE} stroke={INK} strokeWidth="0.8" strokeDasharray="2 2" />
        <text x="83" y="0" fontSize="8.5" fontFamily="monospace" fill={MUTED}>Open slots</text>
        <rect x="154" y="-7" width="10" height="8" rx="2" fill={VERMILION} />
        <text x="169" y="0" fontSize="8.5" fontFamily="monospace" fill={INK}>Real cutoff</text>
      </g>
    </svg>
  );
}

function IdentityDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />

      {/* Product node */}
      <rect x="44" y="88" width="108" height="84" rx="10" fill={IVORY} stroke={INK} strokeWidth="1.5" />
      {/* Minimal shoe/object silhouette */}
      <path
        d="M62 142 h72 v-10 c-16 0-26-8-34-18 l-12 10 c-10 2-20 4-26 10 z"
        fill={INK}
      />
      <text x="98" y="194" fontSize="9.5" fontFamily="monospace" fill={MUTED} textAnchor="middle">
        THE PRODUCT
      </text>

      {/* Mirror bridge */}
      <line x1="158" y1="130" x2="218" y2="130" stroke={VERMILION} strokeWidth="2" />
      <polygon points="215,124 225,130 215,136" fill={VERMILION} />

      {/* Aspirational Identity circle */}
      <circle cx="304" cy="130" r="68" fill={SAGE} opacity="0.6" />
      <circle cx="304" cy="130" r="50" fill={WHITE} stroke={INK} strokeWidth="1.5" />
      <circle cx="304" cy="112" r="13" fill={VERMILION} />
      <path d="M276 156 c4-18 52-18 56 0" fill={INK} />
      <text x="304" y="218" fontSize="9.5" fontFamily="monospace" fill={INK} fontWeight="600" textAnchor="middle">
        WHO I WANT TO BE
      </text>
    </svg>
  );
}

function ContrastDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />

      {/* Basic card */}
      <rect x="44" y="42" width="152" height="176" rx="10" fill={IVORY} stroke={RULE} strokeWidth="1.2" />
      <text x="64" y="70" fontSize="9.5" fontFamily="monospace" letterSpacing="1.4" fill={MUTED}>
        BASIC
      </text>
      <rect x="64" y="84" width="60" height="10" rx="2" fill={MUTED} opacity="0.55" />
      <line x1="64" y1="108" x2="176" y2="108" stroke={RULE} strokeWidth="1" />
      {[128, 152, 176].map((y, i) => (
        <g key={i}>
          <circle cx="70" cy={y} r="4" fill={i < 2 ? INK : 'none'} stroke={INK} strokeWidth="1" opacity={i < 2 ? 0.65 : 0.25} />
          <rect x="82" y={y - 3} width={82 - i * 10} height="6" rx="2" fill="rgba(23,23,23,0.16)" opacity={i < 2 ? 1 : 0.4} />
        </g>
      ))}

      {/* Premium card */}
      <rect x="224" y="34" width="152" height="192" rx="10" fill={SAGE} opacity="0.32" />
      <rect x="224" y="34" width="152" height="192" rx="10" fill="none" stroke={INK} strokeWidth="1.6" />
      <rect x="244" y="54" width="54" height="16" rx="8" fill={VERMILION} />
      <text x="271" y="65" fontSize="8" fontFamily="monospace" fontWeight="600" fill={WHITE} textAnchor="middle">
        CLEAR
      </text>
      <text x="244" y="92" fontSize="9.5" fontFamily="monospace" letterSpacing="1.4" fill={INK} fontWeight="600">
        PREMIUM
      </text>
      <line x1="244" y1="108" x2="356" y2="108" stroke={INK} strokeWidth="1" opacity="0.2" />
      {[128, 152, 176, 200].map((y, i) => (
        <g key={i}>
          <circle cx="250" cy={y} r="4.5" fill={VERMILION} />
          <rect x="262" y={y - 3} width={88 - (i % 2) * 14} height="6" rx="2" fill={INK} opacity="0.82" />
        </g>
      ))}
    </svg>
  );
}

function RepetitionDiagram() {
  const touchpoints = [
    { x: 34, label: 'POST', w: 74, h: 102 },
    { x: 126, label: 'BAG', w: 74, h: 102 },
    { x: 218, label: 'CARD', w: 74, h: 102 },
    { x: 310, label: 'SIGN', w: 76, h: 102 },
  ];
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />
      <line x1="34" y1="196" x2="386" y2="196" stroke={RULE} strokeWidth="1" />

      {touchpoints.map((tp, i) => (
        <g key={tp.label}>
          <rect
            x={tp.x}
            y="62"
            width={tp.w}
            height={tp.h}
            rx="8"
            fill={i % 2 === 0 ? IVORY : SAGE}
            stroke={INK}
            strokeWidth="1.3"
          />
          {/* Same consistent brand mark */}
          <rect x={tp.x + 22} y="92" width="30" height="30" rx="15" fill={VERMILION} stroke={INK} strokeWidth="1.2" />
          <rect x={tp.x + 31} y="101" width="12" height="12" rx="2" fill={WHITE} />
          <rect x={tp.x + 16} y="136" width="42" height="5" rx="2" fill={INK} opacity="0.8" />
          <text
            x={tp.x + tp.w / 2}
            y="184"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.2"
            fill={MUTED}
            textAnchor="middle"
          >
            {tp.label}
          </text>
        </g>
      ))}
      <text x="210" y="226" fontSize="9.5" fontFamily="monospace" fill={INK} textAnchor="middle">
        Same voice · Same colors · Every touchpoint
      </text>
    </svg>
  );
}

function AssociationDiagram() {
  const nodes = [
    { cx: 108, cy: 76, label: 'CRAFT' },
    { cx: 312, cy: 76, label: 'THOUGHTFUL' },
    { cx: 210, cy: 208, label: 'QUALITY' },
  ];
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <DotGrid id="dot-09" />
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />
      <rect width="420" height="260" rx="10" fill="url(#dot-09)" />

      {/* Connecting spokes */}
      {nodes.map((n) => (
        <line key={n.label} x1="210" y1="126" x2={n.cx} y2={n.cy} stroke={INK} strokeWidth="1.5" />
      ))}

      {/* Central brand hub */}
      <circle cx="210" cy="126" r="36" fill={INK} />
      <circle cx="210" cy="126" r="10" fill={VERMILION} />
      <text x="210" y="130" fontSize="8" fontFamily="monospace" fill={WHITE} textAnchor="middle" dy="20">
        BRAND
      </text>

      {/* Outer association nodes */}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.cx - 48} y={n.cy - 18} width="96" height="36" rx="18" fill={SAGE} stroke={INK} strokeWidth="1.3" />
          <text x={n.cx} y={n.cy + 3.5} fontSize="9.5" fontFamily="monospace" fontWeight="600" fill={INK} textAnchor="middle">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ValueDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />

      {/* Left: Specs */}
      <rect x="30" y="54" width="144" height="152" rx="8" fill={IVORY} stroke={RULE} strokeWidth="1.2" />
      <text x="48" y="80" fontSize="9" fontFamily="monospace" letterSpacing="1.3" fill={MUTED}>
        FEATURE
      </text>
      <text x="48" y="106" fontSize="11.5" fontFamily="sans-serif" fill={MUTED}>750W motor</text>
      <text x="48" y="130" fontSize="11.5" fontFamily="sans-serif" fill={MUTED}>3 steel blades</text>
      <text x="48" y="154" fontSize="11.5" fontFamily="sans-serif" fill={MUTED}>2-liter jar</text>
      <rect x="48" y="172" width="60" height="8" rx="4" fill="rgba(23,23,23,0.1)" />

      {/* Transformation arrow */}
      <line x1="184" y1="130" x2="232" y2="130" stroke={VERMILION} strokeWidth="2.2" />
      <polygon points="229,124 239,130 229,136" fill={VERMILION} />

      {/* Right: Outcome */}
      <rect x="246" y="54" width="144" height="152" rx="8" fill={SAGE} stroke={INK} strokeWidth="1.5" />
      <text x="264" y="80" fontSize="9" fontFamily="monospace" letterSpacing="1.3" fill={VERMILION} fontWeight="700">
        OUTCOME
      </text>
      <circle cx="318" cy="126" r="24" fill={WHITE} stroke={INK} strokeWidth="1.3" />
      <path d="M308 126 l7 7 l14 -14" stroke={VERMILION} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="318" y="172" fontSize="11.5" fontFamily="sans-serif" fontWeight="600" fill={INK} textAnchor="middle">
        Breakfast ready
      </text>
      <text x="318" y="188" fontSize="10.5" fontFamily="sans-serif" fill={MUTED} textAnchor="middle">
        with less effort
      </text>
    </svg>
  );
}

function LossAversionDiagram() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto block" aria-hidden="true">
      <rect width="420" height="260" rx="10" fill={WHITE} stroke={RULE} strokeWidth="1.2" />

      {/* Origin */}
      <circle cx="56" cy="130" r="14" fill={INK} />
      <circle cx="56" cy="130" r="4" fill={WHITE} />

      {/* Path A: Addressed */}
      <path d="M70 124 C140 82, 220 74, 344 74" fill="none" stroke={INK} strokeWidth="2.2" />
      <circle cx="356" cy="74" r="14" fill={SAGE} stroke={INK} strokeWidth="1.5" />
      <path d="M350 74 l4 4 l8 -8" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="190" y="60" fontSize="9.5" fontFamily="monospace" fontWeight="600" fill={INK}>
        FIXED · ENQUIRIES STAY
      </text>
      {[175, 230, 285].map((x) => (
        <circle key={x} cx={x} cy={78} r="4.5" fill={INK} />
      ))}

      {/* Path B: Unresolved */}
      <path d="M70 136 C140 178, 220 186, 344 186" fill="none" stroke={VERMILION} strokeWidth="1.6" strokeDasharray="5 5" />
      <circle cx="356" cy="186" r="14" fill={IVORY} stroke={VERMILION} strokeWidth="1.5" />
      <path d="M351 181 l10 10 M361 181 l-10 10" stroke={VERMILION} strokeWidth="1.6" strokeLinecap="round" />
      <text x="166" y="218" fontSize="9.5" fontFamily="monospace" fill={VERMILION} fontWeight="600">
        UNRESOLVED · MISSED LEADS
      </text>
      {/* Fading/leaking dots dropping downward */}
      {[
        [185, 198, 0.7],
        [240, 206, 0.45],
        [295, 212, 0.25],
      ].map(([cx, cy, op], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill={VERMILION} opacity={op} />
      ))}
    </svg>
  );
}

const DIAGRAM_MAP = {
  attention: AttentionDiagram,
  relevance: RelevanceDiagram,
  emotion: EmotionDiagram,
  friction: FrictionDiagram,
  urgency: UrgencyDiagram,
  identity: IdentityDiagram,
  contrast: ContrastDiagram,
  repetition: RepetitionDiagram,
  association: AssociationDiagram,
  value: ValueDiagram,
  'loss-aversion': LossAversionDiagram,
};

export function LawDiagram({ slug, alt }) {
  const Component = DIAGRAM_MAP[slug] || AttentionDiagram;
  return (
    <div role="img" aria-label={alt} className="w-full">
      <Component />
    </div>
  );
}
