import React from 'react';

const UserAvatar = ({ color = '#2D3748', size = 48 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="23" fill={`${color}12`} stroke={color} strokeWidth="1.5" />
    <circle cx="24" cy="17" r="8" fill={color} />
    <path d="M8,42 Q8,30 24,30 Q40,30 40,42" fill={color} opacity={0.75} />
  </svg>
);

const DocStack = ({ color = '#D69E2E', size = 22 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 22 22">
    <rect x="4" y="1" width="15" height="18" rx="2" fill={`${color}25`} stroke={color} strokeWidth="1" />
    <rect x="2" y="3" width="15" height="18" rx="2" fill="white" stroke={color} strokeWidth="1.2" />
    <line x1="5" y1="9" x2="14" y2="9" stroke={color} strokeWidth="1" opacity="0.5" />
    <line x1="5" y1="13" x2="12" y2="13" stroke={color} strokeWidth="1" opacity="0.5" />
  </svg>
);

const DbIcon = ({ color = '#D69E2E', size = 22 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 22 22">
    <ellipse cx="11" cy="5" rx="8" ry="3.5" fill={`${color}30`} stroke={color} strokeWidth="1.3" />
    <path d="M3,5 v12 c0,2 3.5,3.5 8,3.5 s8,-1.5 8,-3.5 v-12" fill="none" stroke={color} strokeWidth="1.3" />
  </svg>
);

const OverviewDiagram = () => {
  return (
    <svg viewBox="0 0 600 900" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="shadow" x="-2%" y="-2%" width="104%" height="106%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="shadowH" x="-2%" y="-2%" width="106%" height="110%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.12" />
        </filter>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <marker id="aD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#1F2937" />
        </marker>
        <marker id="aG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#D69E2E" />
        </marker>
        <marker id="aGr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#059669" />
        </marker>
        <linearGradient id="mitraG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#374151" /><stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
      </defs>

      {/* ─── Title ─── */}
      <text x="300" y="30" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1A202C">System Overview</text>

      {/* ═══════ TOP: USER (left) + MITRA (right) ═══════ */}

      {/* Researcher */}
      <g transform="translate(20, 50)">
        <rect x="0" y="0" width="200" height="90" rx="12" fill="white" stroke="#E2E8F0" strokeWidth="2" filter="url(#shadow)" />
        <g transform="translate(12, 18)"><UserAvatar color="#2D3748" size={50} /></g>
        <text x="72" y="38" fontSize="16" fontWeight="700" fill="#1A202C">Researcher</text>
        <text x="72" y="56" fontSize="12" fill="#4A5568">Asks natural-language</text>
        <text x="72" y="70" fontSize="12" fill="#4A5568">question about physics</text>
      </g>

      {/* MITRA System */}
      <g transform="translate(260, 45)">
        <rect x="0" y="0" width="320" height="105" rx="12" fill="url(#mitraG)" stroke="#111827" strokeWidth="2" filter="url(#shadowH)" />
        <rect x="0" y="0" width="320" height="4" rx="2" fill="#D69E2E" />
        <g transform="translate(14, 16)" filter="url(#glow)">
          <circle cx="12" cy="12" r="9" fill="#D69E2E20" stroke="#D69E2E" strokeWidth="2" />
          <line x1="18" y1="18" x2="26" y2="26" stroke="#D69E2E" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <text x="50" y="32" fontSize="20" fontWeight="800" fill="#FFF">MITRA</text>
        <text x="14" y="55" fontSize="11" fill="#D1D5DB">Parses, converts to Markdown,</text>
        <text x="14" y="70" fontSize="11" fill="#D1D5DB">tags with metadata, stores in</text>
        <text x="14" y="85" fontSize="11" fill="#D1D5DB">hierarchical two-store DB.</text>
        <g transform="translate(210, 55)">
          <DbIcon color="#D69E2E" size={20} />
          <text x="24" y="14" fontSize="10" fill="#CBD5E0" fontWeight="600">SQLite</text>
        </g>
        <g transform="translate(210, 78)">
          <DbIcon color="#D69E2E" size={20} />
          <text x="24" y="14" fontSize="10" fill="#CBD5E0" fontWeight="600">LanceDB</text>
        </g>
      </g>

      {/* Arrows: User ↔ MITRA */}
      <path d="M 225 85 C 240 85 248 78 255 78" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#aD)" />
      <text x="232" y="72" fontSize="12" fontWeight="700" fill="#1F2937">Query</text>
      <path d="M 260 108 C 245 108 235 112 225 112" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="6,4" markerEnd="url(#aGr)" />
      <text x="228" y="128" fontSize="12" fontWeight="700" fill="#059669">Cited Answer</text>

      {/* ═══════ RIGHT SIDE: DATA CONTRIBUTORS ═══════ */}
      <g transform="translate(310, 170)">
        <rect x="0" y="0" width="280" height="320" rx="10" fill="#FFFDF7" stroke="#E5C07B" strokeWidth="1.5" filter="url(#shadow)" />
        <text x="16" y="24" fontSize="16" fontWeight="700" fill="#92400E">Data Contributors</text>

        {[
          { y: 38, label: 'Analysis Group 1', color: '#B7791F', stroke: '#E5C07B' },
          { y: 100, label: 'Analysis Group 2', color: '#B7791F', stroke: '#E5C07B' },
          { y: 162, label: 'Analysis Group 3 ...', color: '#B7791F', stroke: '#E5C07B' },
          { y: 230, label: 'Shifter / Operator', color: '#2563EB', stroke: '#3B82F6' },
          { y: 270, label: 'Engineer', color: '#059669', stroke: '#059669' },
        ].map((item, i) => (
          <g key={i} transform={`translate(10, ${item.y})`}>
            <rect x="0" y="0" width="260" height="52" rx="8" fill="white" stroke={item.stroke} strokeWidth="1.3" filter="url(#shadow)" />
            <g transform="translate(8, 4)"><UserAvatar color={item.color} size={40} /></g>
            <text x="56" y="22" fontSize="13" fontWeight="700" fill="#1A202C">{item.label}</text>
            {i < 3 && (
              <g transform="translate(56, 30)">
                <rect x="0" y="0" width="34" height="14" rx="3" fill="#E8E8E8" stroke="#888" strokeWidth="0.5" />
                <text x="17" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#333" fontFamily="serif">LaTeX</text>
                <rect x="38" y="0" width="34" height="14" rx="3" fill="#E44D26" />
                <text x="55" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">HTML</text>
                <rect x="76" y="0" width="24" height="14" rx="3" fill="#083FA1" />
                <text x="88" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">MD</text>
              </g>
            )}
            {i >= 3 && (
              <g transform="translate(56, 30)">
                <rect x="0" y="0" width="34" height="14" rx="3" fill="#E44D26" />
                <text x="17" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">HTML</text>
                <rect x="38" y="0" width="24" height="14" rx="3" fill="#083FA1" />
                <text x="50" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">MD</text>
              </g>
            )}
          </g>
        ))}
      </g>

      {/* Arrows: Contributors → MITRA */}
      <path d="M 310 230 C 280 230 260 160 420 155" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#aG)" />
      <path d="M 310 290 C 270 290 250 180 420 160" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#aG)" />
      <path d="M 310 355 C 260 355 240 190 420 170" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#aG)" />
      <path d="M 310 420 C 250 420 240 200 420 175" fill="none" stroke="#3B82F6" strokeWidth="2" markerEnd="url(#aD)" />
      <path d="M 310 460 C 240 460 230 210 420 180" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#aGr)" />

      {/* ═══════ BELOW USER: QUERY CLASSIFICATION ═══════ */}
      <g transform="translate(20, 170)">
        <line x1="110" y1="0" x2="110" y2="25" stroke="#1F2937" strokeWidth="2" markerEnd="url(#aD)" />
        <text x="110" y="48" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1A202C">Query Classification</text>

        {/* Mode pills */}
        <rect x="10" y="60" width="115" height="30" rx="15" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2" filter="url(#shadow)" />
        <text x="67" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5B21B6">Analysis Mode</text>

        <rect x="140" y="60" width="115" height="30" rx="15" fill="#FDE8E8" stroke="#E11D48" strokeWidth="2" filter="url(#shadow)" />
        <text x="197" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9F1239">Shifter Mode</text>

        {/* Bus line connecting both modes to all 3 types */}
        <line x1="67" y1="92" x2="67" y2="105" stroke="#7C3AED" strokeWidth="2" />
        <line x1="197" y1="92" x2="197" y2="105" stroke="#E11D48" strokeWidth="2" />
        <line x1="30" y1="105" x2="240" y2="105" stroke="#4A5568" strokeWidth="2" />
        <circle cx="130" cy="105" r="4" fill="#4A5568" />
      </g>

      {/* ═══════ QUERY TYPE CARDS (vertical stack) ═══════ */}

      {/* Comparison */}
      <g transform="translate(20, 310)">
        <line x1="60" y1="-5" x2="60" y2="0" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#aG)" />
        <rect x="0" y="5" width="260" height="75" rx="8" fill="white" stroke="#D69E2E" strokeWidth="2.5" filter="url(#shadow)" />
        <rect x="10" y="14" width="105" height="22" rx="11" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="1.2" />
        <text x="62" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350F">COMPARISON</text>
        <text x="12" y="55" fontSize="12" fill="#374151" fontStyle="italic" fontWeight="500">"Compare signal selection</text>
        <text x="12" y="70" fontSize="12" fill="#374151" fontStyle="italic" fontWeight="500">in Analysis A vs B"</text>
      </g>

      {/* Discovery */}
      <g transform="translate(20, 400)">
        <rect x="0" y="5" width="260" height="85" rx="8" fill="white" stroke="#2563EB" strokeWidth="2.5" filter="url(#shadow)" />
        <rect x="10" y="14" width="95" height="22" rx="11" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.2" />
        <text x="57" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">DISCOVERY</text>
        <text x="12" y="55" fontSize="12" fill="#374151" fontStyle="italic" fontWeight="500">"What analyses study dark</text>
        <text x="12" y="70" fontSize="12" fill="#374151" fontStyle="italic" fontWeight="500">matter with mono-jet</text>
        <text x="12" y="85" fontSize="12" fill="#374151" fontStyle="italic" fontWeight="500">signatures?"</text>
      </g>

      {/* Summary */}
      <g transform="translate(20, 505)">
        <rect x="0" y="5" width="260" height="75" rx="8" fill="white" stroke="#059669" strokeWidth="2.5" filter="url(#shadow)" />
        <rect x="10" y="14" width="88" height="22" rx="11" fill="#D1FAE5" stroke="#059669" strokeWidth="1.2" />
        <text x="54" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">SUMMARY</text>
        <text x="12" y="55" fontSize="12" fill="#374151" fontStyle="italic" fontWeight="500">"Summarize background</text>
        <text x="12" y="70" fontSize="12" fill="#374151" fontStyle="italic" fontWeight="500">estimation in Analysis A"</text>
      </g>

      {/* Vertical connector lines from bus to cards */}
      <path d="M 80 275 L 80 310" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#aG)" />
      <path d="M 80 390 L 80 405" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#aD)" />
      <path d="M 80 490 L 80 510" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#aGr)" />

      {/* Dataset info */}
      <g transform="translate(20, 610)">
        <rect x="0" y="0" width="560" height="50" rx="6" fill="#FFFDF7" stroke="#E5C07B" strokeWidth="1" strokeDasharray="5,3" />
        <text x="12" y="18" fontSize="11" fill="#78350F" fontWeight="500"><tspan fontWeight="700">Analysis docs: </tspan>physics notes from CMS working groups (LaTeX, HTML)</text>
        <text x="12" y="38" fontSize="11" fill="#1E3A5F" fontWeight="500"><tspan fontWeight="700">Shifter docs: </tspan>CMS detector shift procedures, on-call instructions, DQM guides</text>
      </g>
    </svg>
  );
};

export default OverviewDiagram;
