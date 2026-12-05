// Simple line illustrations (Indian wedding motifs), one per page tile.
const G = "#E9C7B8"; // light rose gold
const common = { fill: "none", stroke: G, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

const arch = (x, y, w, h) => `M${x} ${y + h} V${y + h * 0.45} Q${x} ${y} ${x + w / 2} ${y - h * 0.18} Q${x + w} ${y} ${x + w} ${y + h * 0.45} V${y + h}`;

const ART = {
  // diya with flame
  celebrations: (
    <g {...common}>
      <path d="M70 120 Q100 150 130 120 Z" /><path d="M60 120 H140" />
      <path d="M100 112 Q86 92 100 68 Q114 92 100 112 Z" />
      <path d="M100 100 Q95 92 100 84" opacity=".6" />
      <path d="M30 70 L36 76 M170 70 L164 76 M100 40 V50 M60 48 L66 56 M140 48 L134 56" opacity=".7" />
    </g>
  ),
  // marigold garland / toran
  gallery: (
    <g {...common}>
      <path d="M20 50 Q100 110 180 50" />
      {[30, 50, 70, 90, 110, 130, 150, 170].map((x, i) => {
        const y = 50 + 52 * Math.sin(((x - 20) / 160) * Math.PI);
        return <g key={x}><circle cx={x} cy={y + 8} r="7" /><circle cx={x} cy={y + 8} r="2.5" /><path d={`M${x} ${y + 15} V${y + 26 - (i % 2) * 6}`} opacity=".7" /></g>;
      })}
    </g>
  ),
  // lotus
  stories: (
    <g {...common}>
      <path d="M100 130 Q78 110 100 70 Q122 110 100 130 Z" />
      <path d="M100 130 Q62 120 62 84 Q90 92 100 130" />
      <path d="M100 130 Q138 120 138 84 Q110 92 100 130" />
      <path d="M100 130 Q50 136 40 104 Q74 102 100 130" opacity=".8" />
      <path d="M100 130 Q150 136 160 104 Q126 102 100 130" opacity=".8" />
      <path d="M50 142 Q100 156 150 142" opacity=".6" />
    </g>
  ),
  // paisley (kairi)
  wardrobe: (
    <g {...common}>
      <path d="M100 40 C140 40 156 84 130 112 C112 132 80 130 76 104 C74 84 96 78 104 92 C110 102 98 108 92 102" />
      <path d="M100 52 C128 54 140 82 122 100" opacity=".6" />
      <circle cx="88" cy="138" r="3" /><circle cx="104" cy="146" r="3" /><circle cx="122" cy="140" r="3" />
    </g>
  ),
  // jharokha / arched window
  venue: (
    <g {...common}>
      <path d={arch(62, 70, 76, 80)} /><path d={arch(74, 84, 52, 66)} opacity=".7" />
      <path d="M50 150 H150" /><path d="M56 158 H144" opacity=".6" />
      <path d="M100 52 V44" /><circle cx="100" cy="40" r="3" />
      <path d="M62 150 V120 M138 150 V120" opacity=".5" />
    </g>
  ),
  // palace silhouette with domes (Rajwada-like arches)
  travel: (
    <g {...common}>
      <path d="M30 150 H170" /><path d="M40 150 V92 H160 V150" />
      <path d="M40 92 V76 H70 V92 M130 92 V76 H160 V92" />
      <path d="M100 92 V62 Q100 40 100 34" /><path d="M82 92 Q82 56 100 52 Q118 56 118 92" />
      {[52, 100, 148].map((x) => <path key={x} d={`M${x - 9} 150 V124 Q${x} 108 ${x + 9} 124 V150`} />)}
      <circle cx="100" cy="30" r="3" />
    </g>
  ),
  // envelope with seal
  invitation: (
    <g {...common}>
      <rect x="48" y="66" width="104" height="72" rx="3" />
      <path d="M48 70 L100 112 L152 70" />
      <circle cx="100" cy="112" r="9" /><path d="M96 112 L99 115 L105 108" opacity=".8" />
    </g>
  ),
  // mandala for families
  family: (
    <g {...common}>
      <circle cx="100" cy="100" r="8" /><circle cx="100" cy="100" r="30" opacity=".7" /><circle cx="100" cy="100" r="48" opacity=".5" />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} transform={`rotate(${i * 30} 100 100)`} d="M100 70 Q94 58 100 46 Q106 58 100 70" />
      ))}
    </g>
  ),
};

export default function TileArt({ slug }) {
  return (
    <svg className="tile__art" viewBox="0 0 200 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={`tg-${slug}`} cx="50%" cy="38%" r="75%">
          <stop offset="0" stopColor="#7A3A52" /><stop offset="1" stopColor="#3E1F2E" />
        </radialGradient>
      </defs>
      <rect width="200" height="180" fill={`url(#tg-${slug})`} />
      <g transform="translate(15 -12) scale(.85)">{ART[slug]}</g>
    </svg>
  );
}
