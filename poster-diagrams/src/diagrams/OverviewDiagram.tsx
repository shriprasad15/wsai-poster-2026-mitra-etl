import React from 'react';

const UserAvatar = ({ color = '#2D3748', size = 48 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="23" fill={`${color}12`} stroke={color} strokeWidth="1.5" />
    <circle cx="24" cy="17" r="8" fill={color} />
    <path d="M8,42 Q8,30 24,30 Q40,30 40,42" fill={color} opacity={0.75} />
  </svg>
);

const DocStack = ({ color = '#D69E2E', size = 26 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 26 26">
    <rect x="5" y="1" width="18" height="22" rx="2" fill={`${color}25`} stroke={color} strokeWidth="1" />
    <rect x="3" y="3" width="18" height="22" rx="2" fill="white" stroke={color} strokeWidth="1.2" />
    <line x1="7" y1="10" x2="17" y2="10" stroke={color} strokeWidth="1" opacity="0.5" />
    <line x1="7" y1="14" x2="15" y2="14" stroke={color} strokeWidth="1" opacity="0.5" />
    <line x1="7" y1="18" x2="16" y2="18" stroke={color} strokeWidth="1" opacity="0.5" />
  </svg>
);

const DbIcon = ({ color = '#D69E2E', size = 24 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <ellipse cx="12" cy="5" rx="9" ry="3.5" fill={`${color}30`} stroke={color} strokeWidth="1.3" />
    <path d="M3,5 v14 c0,2 4,3.5 9,3.5 s9,-1.5 9,-3.5 v-14" fill="none" stroke={color} strokeWidth="1.3" />
    <ellipse cx="12" cy="12" rx="9" ry="2.5" fill="none" stroke={color} strokeWidth="0.8" opacity="0.4" />
  </svg>
);

const OverviewDiagram = () => {
  return (
    <svg viewBox="0 0 1100 560" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="shadow" x="-3%" y="-3%" width="106%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="shadowHeavy" x="-3%" y="-3%" width="108%" height="114%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000" floodOpacity="0.14" />
        </filter>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="mitraGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#374151" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
        <marker id="arrowGold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#D69E2E" />
        </marker>
        <marker id="arrowDark" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#2D3748" />
        </marker>
        <marker id="arrowGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#059669" />
        </marker>
        <marker id="arrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#2563EB" />
        </marker>
        <marker id="arrowTeal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#065F46" />
        </marker>
      </defs>

      {/* ─── Title ─── */}
      <text x="550" y="38" textAnchor="middle" fontSize="30" fontWeight="800" fill="#1A202C">System Overview</text>

      {/* ═══ LEFT SIDE: RESEARCHER (top-left) ═══ */}
      <g transform="translate(40, 70)">
        <rect x="0" y="0" width="230" height="105" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="1.5" filter="url(#shadow)" />
        <g transform="translate(14, 20)"><UserAvatar color="#2D3748" size={56} /></g>
        <text x="84" y="42" fontSize="18" fontWeight="700" fill="#1A202C">Researcher</text>
        <text x="84" y="63" fontSize="13" fill="#4A5568">Asks natural-language</text>
        <text x="84" y="80" fontSize="13" fill="#4A5568">question about physics</text>
      </g>

      {/* ═══ CENTER: MITRA ═══ */}
      <g transform="translate(380, 55)">
        <rect x="0" y="0" width="310" height="250" rx="14" fill="url(#mitraGrad)" stroke="#111827" strokeWidth="1.5" filter="url(#shadowHeavy)" />
        <rect x="0" y="0" width="310" height="5" rx="3" fill="#D69E2E" />
        {/* Search icon */}
        <g transform="translate(18, 18)" filter="url(#glow)">
          <circle cx="14" cy="14" r="10" fill="#D69E2E20" stroke="#D69E2E" strokeWidth="2" />
          <line x1="21" y1="21" x2="30" y2="30" stroke="#D69E2E" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <text x="58" y="40" fontSize="26" fontWeight="800" fill="#FFF">MITRA</text>
        <text x="18" y="75" fontSize="14" fill="#D1D5DB">Documents are parsed, converted to</text>
        <text x="18" y="94" fontSize="14" fill="#D1D5DB">Markdown, tagged with metadata, and</text>
        <text x="18" y="113" fontSize="14" fill="#D1D5DB">stored in a hierarchical two-store</text>
        <text x="18" y="132" fontSize="14" fill="#D1D5DB">database system.</text>
        <rect x="18" y="145" width="274" height="26" rx="5" fill="#1F293780" />
        <text x="155" y="163" textAnchor="middle" fontSize="10.5" fill="#9CA3AF" fontFamily="monospace">LaTeX/HTML → Markdown → Tagged → DB</text>
        <g transform="translate(60, 190)">
          <DbIcon color="#D69E2E" size={22} />
          <text x="28" y="15" fontSize="11" fill="#D1D5DB" fontWeight="600">SQLite</text>
        </g>
        <g transform="translate(180, 190)">
          <DbIcon color="#D69E2E" size={22} />
          <text x="28" y="15" fontSize="11" fill="#D1D5DB" fontWeight="600">LanceDB</text>
        </g>
      </g>

      {/* ═══ RIGHT SIDE: DATA CONTRIBUTORS ═══ */}
      <g transform="translate(780, 50)">
        <rect x="0" y="0" width="300" height="400" rx="12" fill="#FFFDF7" stroke="#E5C07B" strokeWidth="1.5" filter="url(#shadow)" />
        <text x="20" y="28" fontSize="18" fontWeight="700" fill="#92400E">Data Contributors</text>

        {[
          { y: 42, label: 'Analysis Group 1', sub: 'Upload LaTeX / HTML physics notes', color: '#B7791F', stroke: '#E5C07B' },
          { y: 112, label: 'Analysis Group 2', sub: 'Upload LaTeX / HTML physics notes', color: '#B7791F', stroke: '#E5C07B' },
          { y: 182, label: 'Analysis Group 3 ...', sub: 'Upload LaTeX / HTML physics notes', color: '#B7791F', stroke: '#E5C07B' },
          { y: 260, label: 'Shifter / Operator', sub: 'Upload HTML shift guides, DQM docs', color: '#2563EB', stroke: '#3B82F6' },
          { y: 330, label: 'Engineer', sub: 'Procedures, wikis', color: '#059669', stroke: '#059669' },
        ].map((item, i) => (
          <g key={i} transform={`translate(12, ${item.y})`}>
            <rect x="0" y="0" width="276" height="60" rx="10" fill="white" stroke={item.stroke} strokeWidth="1.3" filter="url(#shadow)" />
            <g transform="translate(10, 6)"><UserAvatar color={item.color} size={44} /></g>
            <g transform="translate(60, 12)"><DocStack color={item.color} size={22} /></g>
            <text x="90" y="28" fontSize="14" fontWeight="700" fill="#1A202C">{item.label}</text>
            <text x="90" y="46" fontSize="12" fill="#4A5568">{item.sub}</text>
          </g>
        ))}
      </g>

      {/* ─── Arrows: Contributors → MITRA ─── */}
      <path d="M 780 122 C 740 122 720 135 695 135" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <path d="M 780 192 C 740 192 720 175 695 175" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <path d="M 780 262 C 740 262 720 220 695 220" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <path d="M 780 340 C 740 340 720 260 695 260" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrowBlue)" />
      <path d="M 780 410 C 740 410 720 285 695 285" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#arrowGreen)" />

      {/* ─── Arrows: User ↔ MITRA ─── */}
      <path d="M 270 115 C 320 115 350 125 375 125" fill="none" stroke="#2D3748" strokeWidth="2.5" markerEnd="url(#arrowDark)" />
      <text x="295" y="105" fontSize="14" fontWeight="700" fill="#2D3748">Query</text>

      <path d="M 380 175 C 340 175 300 155 270 155" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="7,4" markerEnd="url(#arrowGreen)" />
      <text x="288" y="195" fontSize="14" fontWeight="700" fill="#059669">Cited Answer</text>

      {/* ═══ BELOW USER: QUERY CLASSIFICATION ═══ */}
      <line x1="150" y1="172" x2="150" y2="210" stroke="#2D3748" strokeWidth="1.5" markerEnd="url(#arrowDark)" />
      <text x="150" y="235" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1A202C">Query Classification</text>

      {/* Mode pills */}
      <rect x="45" y="252" width="135" height="34" rx="17" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="2" filter="url(#shadow)" />
      <text x="112" y="274" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350F">Analysis Mode</text>

      <rect x="195" y="252" width="135" height="34" rx="17" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" filter="url(#shadow)" />
      <text x="262" y="274" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A5F">Shifter Mode</text>

      {/* ─── Arrows: both modes → all three query type cards ─── */}
      {/* Single combined arrow from both modes merging down to a center point, then branching to all 3 cards */}
      <path d="M 112 288 L 112 300 L 190 300" fill="none" stroke="#2D3748" strokeWidth="1.5" />
      <path d="M 262 288 L 262 300 L 190 300" fill="none" stroke="#2D3748" strokeWidth="1.5" />
      {/* Center junction dot */}
      <circle cx="190" cy="300" r="4" fill="#2D3748" />
      {/* Branch to each card */}
      <path d="M 190 300 L 110 320" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <path d="M 190 300 L 340 320" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrowBlue)" />
      <path d="M 190 300 L 565 320" fill="none" stroke="#065F46" strokeWidth="2" markerEnd="url(#arrowTeal)" />

      {/* ═══ QUERY TYPE CARDS ═══ */}
      {/* Comparison */}
      <g transform="translate(20, 320)">
        <rect x="0" y="0" width="215" height="110" rx="10" fill="white" stroke="#D69E2E" strokeWidth="2" filter="url(#shadow)" />
        <rect x="12" y="12" width="115" height="24" rx="12" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="1.2" />
        <text x="69" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350F">COMPARISON</text>
        <text x="14" y="58" fontSize="13" fill="#374151" fontStyle="italic">"Compare signal selection</text>
        <text x="14" y="76" fontSize="13" fill="#374151" fontStyle="italic">in Analysis A vs B"</text>
      </g>

      {/* Discovery */}
      <g transform="translate(250, 320)">
        <rect x="0" y="0" width="215" height="110" rx="10" fill="white" stroke="#3B82F6" strokeWidth="2" filter="url(#shadow)" />
        <rect x="12" y="12" width="100" height="24" rx="12" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.2" />
        <text x="62" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A5F">DISCOVERY</text>
        <text x="14" y="58" fontSize="13" fill="#374151" fontStyle="italic">"What analyses study dark</text>
        <text x="14" y="76" fontSize="13" fill="#374151" fontStyle="italic">matter with mono-jet</text>
        <text x="14" y="94" fontSize="13" fill="#374151" fontStyle="italic">signatures?"</text>
      </g>

      {/* Summary */}
      <g transform="translate(480, 320)">
        <rect x="0" y="0" width="215" height="110" rx="10" fill="white" stroke="#059669" strokeWidth="2" filter="url(#shadow)" />
        <rect x="12" y="12" width="95" height="24" rx="12" fill="#D1FAE5" stroke="#059669" strokeWidth="1.2" />
        <text x="59" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">SUMMARY</text>
        <text x="14" y="58" fontSize="13" fill="#374151" fontStyle="italic">"Summarize background</text>
        <text x="14" y="76" fontSize="13" fill="#374151" fontStyle="italic">estimation in Analysis A"</text>
      </g>

      {/* ═══ DATASET INFO ═══ */}
      <g transform="translate(20, 455)">
        <rect x="0" y="0" width="670" height="56" rx="8" fill="#FFFDF7" stroke="#E5C07B" strokeWidth="1" strokeDasharray="5,3" />
        <text x="14" y="20" fontSize="12" fill="#78350F"><tspan fontWeight="700">Analysis docs: </tspan>physics notes from CMS working groups, stored in databases with web interfaces (LaTeX, HTML)</text>
        <text x="14" y="42" fontSize="12" fill="#1E3A5F"><tspan fontWeight="700">Shifter docs: </tspan>CMS detector shift procedures, on-call instructions, DQM monitoring guides</text>
      </g>

      {/* Footer */}
      <text x="20" y="540" fontSize="11" fill="#94A3B8" fontWeight="500">CMS Collaboration @ CERN  |  ~4000 scientists  |  200+ working groups</text>
    </svg>
  );
};

export default OverviewDiagram;
