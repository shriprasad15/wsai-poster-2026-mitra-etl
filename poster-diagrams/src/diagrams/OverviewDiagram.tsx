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
    <svg viewBox="0 0 1110 530" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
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

      {/* ═══ CENTER: MITRA (compact) ═══ */}
      <g transform="translate(400, 65)">
        <rect x="0" y="0" width="280" height="185" rx="14" fill="url(#mitraGrad)" stroke="#111827" strokeWidth="1.5" filter="url(#shadowHeavy)" />
        <rect x="0" y="0" width="280" height="5" rx="3" fill="#D69E2E" />
        <g transform="translate(16, 16)" filter="url(#glow)">
          <circle cx="12" cy="12" r="9" fill="#D69E2E20" stroke="#D69E2E" strokeWidth="2" />
          <line x1="18" y1="18" x2="26" y2="26" stroke="#D69E2E" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <text x="52" y="34" fontSize="24" fontWeight="800" fill="#FFF">MITRA</text>
        <text x="16" y="62" fontSize="13" fill="#D1D5DB">Documents parsed, converted to</text>
        <text x="16" y="79" fontSize="13" fill="#D1D5DB">Markdown, tagged, and stored in a</text>
        <text x="16" y="96" fontSize="13" fill="#D1D5DB">hierarchical two-store DB system.</text>
        <rect x="16" y="110" width="248" height="24" rx="5" fill="#1F293780" />
        <text x="140" y="126" textAnchor="middle" fontSize="10" fill="#9CA3AF" fontFamily="monospace">LaTeX/HTML → Markdown → Tagged → DB</text>
        <g transform="translate(45, 145)">
          <DbIcon color="#D69E2E" size={20} />
          <text x="24" y="14" fontSize="11" fill="#D1D5DB" fontWeight="600">SQLite</text>
        </g>
        <g transform="translate(155, 145)">
          <DbIcon color="#D69E2E" size={20} />
          <text x="24" y="14" fontSize="11" fill="#D1D5DB" fontWeight="600">LanceDB</text>
        </g>
      </g>

      {/* ═══ RIGHT SIDE: DATA CONTRIBUTORS ═══ */}
      <g transform="translate(750, 50)">
        <rect x="0" y="0" width="340" height="400" rx="12" fill="#FFFDF7" stroke="#E5C07B" strokeWidth="1.5" filter="url(#shadow)" />
        <text x="20" y="28" fontSize="18" fontWeight="700" fill="#92400E">Data Contributors</text>

        {[
          { y: 42, label: 'Analysis Group 1', color: '#B7791F', stroke: '#E5C07B' },
          { y: 112, label: 'Analysis Group 2', color: '#B7791F', stroke: '#E5C07B' },
          { y: 182, label: 'Analysis Group 3 ...', color: '#B7791F', stroke: '#E5C07B' },
          { y: 260, label: 'Shifter / Operator', color: '#2563EB', stroke: '#3B82F6' },
          { y: 330, label: 'Engineer', color: '#059669', stroke: '#059669' },
        ].map((item, i) => (
          <g key={i} transform={`translate(12, ${item.y})`}>
            <rect x="0" y="0" width="316" height="60" rx="10" fill="white" stroke={item.stroke} strokeWidth="1.3" filter="url(#shadow)" />
            <g transform="translate(10, 6)"><UserAvatar color={item.color} size={44} /></g>
            <text x="64" y="24" fontSize="14" fontWeight="700" fill="#1A202C">{item.label}</text>
            {/* LaTeX and Markdown logos inline */}
            {i < 3 && (
              <g transform="translate(64, 32)">
                {/* LaTeX-style logo */}
                <rect x="0" y="0" width="38" height="16" rx="3" fill="#E8E8E8" stroke="#888" strokeWidth="0.5" />
                <text x="19" y="12" textAnchor="middle" fontSize="8" fontWeight="700" fill="#333" fontFamily="serif">LaTeX</text>
                {/* HTML logo */}
                <rect x="44" y="0" width="38" height="16" rx="3" fill="#E44D26" stroke="#C53D1B" strokeWidth="0.5" />
                <text x="63" y="12" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFF">HTML</text>
                {/* Markdown logo */}
                <rect x="88" y="0" width="28" height="16" rx="3" fill="#083FA1" stroke="#062D75" strokeWidth="0.5" />
                <text x="102" y="12" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">MD</text>
              </g>
            )}
            {i === 3 && (
              <g transform="translate(64, 32)">
                <rect x="0" y="0" width="38" height="16" rx="3" fill="#E44D26" stroke="#C53D1B" strokeWidth="0.5" />
                <text x="19" y="12" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFF">HTML</text>
                <rect x="44" y="0" width="28" height="16" rx="3" fill="#083FA1" stroke="#062D75" strokeWidth="0.5" />
                <text x="58" y="12" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">MD</text>
              </g>
            )}
            {i === 4 && (
              <g transform="translate(64, 32)">
                <rect x="0" y="0" width="38" height="16" rx="3" fill="#E44D26" stroke="#C53D1B" strokeWidth="0.5" />
                <text x="19" y="12" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFF">HTML</text>
                <rect x="44" y="0" width="28" height="16" rx="3" fill="#083FA1" stroke="#062D75" strokeWidth="0.5" />
                <text x="58" y="12" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">MD</text>
              </g>
            )}
          </g>
        ))}
      </g>

      {/* ─── Arrows: Contributors → MITRA (curved, flowing) ─── */}
      <path d="M 750 122 C 720 122 710 117 690 115" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <path d="M 750 192 C 720 185 710 160 690 150" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <path d="M 750 262 C 715 255 710 200 690 185" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <path d="M 750 340 C 710 330 705 230 690 210" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrowBlue)" />
      <path d="M 750 410 C 710 395 705 255 690 235" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#arrowGreen)" />

      {/* ─── Arrows: User ↔ MITRA ─── */}
      <path d="M 270 115 C 320 110 360 110 395 110" fill="none" stroke="#2D3748" strokeWidth="2.5" markerEnd="url(#arrowDark)" />
      <text x="310" y="100" fontSize="14" fontWeight="700" fill="#2D3748">Query</text>

      <path d="M 400 155 C 360 160 310 155 270 150" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="7,4" markerEnd="url(#arrowGreen)" />
      <text x="305" y="175" fontSize="14" fontWeight="700" fill="#059669">Cited Answer</text>

      {/* ═══ BELOW USER: QUERY CLASSIFICATION ═══ */}
      <line x1="150" y1="177" x2="150" y2="210" stroke="#2D3748" strokeWidth="1.5" markerEnd="url(#arrowDark)" />
      <text x="190" y="232" textAnchor="middle" fontSize="17" fontWeight="700" fill="#1A202C">Query Classification</text>

      {/* Mode pills side by side (distinct colors from query types) */}
      <rect x="55" y="248" width="128" height="32" rx="16" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2" filter="url(#shadow)" />
      <text x="119" y="269" textAnchor="middle" fontSize="13" fontWeight="700" fill="#5B21B6">Analysis Mode</text>

      <rect x="198" y="248" width="128" height="32" rx="16" fill="#FDE8E8" stroke="#E11D48" strokeWidth="2" filter="url(#shadow)" />
      <text x="262" y="269" textAnchor="middle" fontSize="13" fontWeight="700" fill="#9F1239">Shifter Mode</text>

      {/* Both modes apply to all 3 types — show with a clean horizontal line + 3 vertical drops */}
      <line x1="55" y1="295" x2="326" y2="295" stroke="#4A5568" strokeWidth="2" />
      {/* Vertical connectors from modes down to the line */}
      <line x1="119" y1="282" x2="119" y2="295" stroke="#7C3AED" strokeWidth="2" />
      <line x1="262" y1="282" x2="262" y2="295" stroke="#E11D48" strokeWidth="2" />
      {/* Three drops from the line to each card */}
      <line x1="110" y1="295" x2="110" y2="320" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#arrowGold)" />
      <line x1="340" y1="295" x2="340" y2="320" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrowBlue)" />
      <line x1="570" y1="295" x2="570" y2="320" stroke="#065F46" strokeWidth="2" markerEnd="url(#arrowTeal)" />
      {/* Extend the horizontal line to reach Summary card */}
      <line x1="326" y1="295" x2="570" y2="295" stroke="#4A5568" strokeWidth="2" />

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

      {/* Footer removed */}
    </svg>
  );
};

export default OverviewDiagram;
