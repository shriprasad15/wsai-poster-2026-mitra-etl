import React from 'react';

const Arr = ({ x, y, deg, color, size = 7, sw = 1.8 }:
  { x: number; y: number; deg: number; color: string; size?: number; sw?: number }) => {
  const h = size * 0.55;
  return (
    <path d={`M${-size},${-h} L0,0 L${-size},${h}`} fill="none" stroke={color}
      strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
      transform={`translate(${x},${y}) rotate(${deg})`} />
  );
};

const QueryTypesDiagram = () => (
  <svg viewBox="0 0 540 248" xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', fontFamily: "'Inter','Segoe UI',Arial,sans-serif" }}>
    <defs>
      <filter id="qsh" x="-5%" y="-10%" width="110%" height="128%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000" floodOpacity="0.09" />
      </filter>
    </defs>

    {/* ── Title ── */}
    <text x="270" y="13" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1A202C">
      Query Classification in MITRA
    </text>

    {/* ══ RESEARCHER ROW (slim horizontal strip) ══ */}
    <rect x="120" y="18" width="300" height="46" rx="10"
      fill="white" stroke="#E2E8F0" strokeWidth="1.5" filter="url(#qsh)" />
    {/* Avatar circle */}
    <circle cx="148" cy="41" r="15" fill="#2D3748" />
    <circle cx="148" cy="34" r="6.5" fill="#E2E8F0" />
    <path d="M136,56 Q136,48 148,48 Q160,48 160,56" fill="#E2E8F0" opacity="0.9" />
    {/* Speech bubble */}
    <rect x="170" y="24" width="238" height="32" rx="8"
      fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.1" />
    <polygon points="170,30 163,41 170,50" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="0.9" strokeLinejoin="round" />
    <text x="289" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1A202C">
      Researcher / Physicist (CMS)
    </text>
    <text x="289" y="50" textAnchor="middle" fontSize="8" fill="#6D28D9" fontStyle="italic">
      "What is Z' boson mass range?"
    </text>

    {/* ── Down arrow ── */}
    <path d="M270 64 L270 80" fill="none" stroke="#374151" strokeWidth="2" />
    <Arr x={270} y={80} deg={90} color="#374151" />

    {/* ── Query Classification heading ── */}
    <text x="270" y="96" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1A202C">
      Query Classification
    </text>

    {/* ── Mode pills ── */}
    <rect x="118" y="103" width="118" height="26" rx="13"
      fill="#F3E8FF" stroke="#7C3AED" strokeWidth="1.8" filter="url(#qsh)" />
    <text x="177" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5B21B6">
      Analysis Mode
    </text>
    <rect x="304" y="103" width="108" height="26" rx="13"
      fill="#FEE2E2" stroke="#E11D48" strokeWidth="1.8" filter="url(#qsh)" />
    <text x="358" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9F1239">
      Shifter Mode
    </text>

    {/* ── Branch connectors ── */}
    <line x1="177" y1="129" x2="177" y2="142" stroke="#7C3AED" strokeWidth="1.6" />
    <line x1="358" y1="129" x2="358" y2="142" stroke="#E11D48" strokeWidth="1.6" />
    <line x1="90"  y1="142" x2="450" y2="142" stroke="#4A5568" strokeWidth="1.8" />
    <line x1="90"  y1="142" x2="90"  y2="156" stroke="#B45309" strokeWidth="1.8" />
    <Arr x={90}  y={156} deg={90} color="#B45309" size={6} sw={1.8} />
    <line x1="270" y1="142" x2="270" y2="156" stroke="#1D4ED8" strokeWidth="1.8" />
    <Arr x={270} y={156} deg={90} color="#1D4ED8" size={6} sw={1.8} />
    <line x1="450" y1="142" x2="450" y2="156" stroke="#047857" strokeWidth="1.8" />
    <Arr x={450} y={156} deg={90} color="#047857" size={6} sw={1.8} />

    {/* ══ CARD 1 — CROSS-ANALYSIS (gold) ══ */}
    <rect x="10" y="158" width="170" height="82" rx="9"
      fill="white" stroke="#B45309" strokeWidth="1.8" filter="url(#qsh)" />
    <rect x="20" y="166" width="150" height="20" rx="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.2" />
    <text x="95" y="180" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#78350F">CROSS-ANALYSIS</text>
    <text x="95" y="198" textAnchor="middle" fontSize="8.5" fill="#374151" fontStyle="italic">"Compare MET thresholds:</text>
    <text x="95" y="210" textAnchor="middle" fontSize="8.5" fill="#374151" fontStyle="italic">monojet vs Z' analysis"</text>
    <line x1="22" y1="218" x2="168" y2="218" stroke="#FDE68A" strokeWidth="0.9" />
    <text x="95" y="230" textAnchor="middle" fontSize="7.5" fill="#92400E">Multi-analysis · MapReduce</text>

    {/* ══ CARD 2 — DISCOVERY (blue) ══ */}
    <rect x="185" y="158" width="170" height="82" rx="9"
      fill="white" stroke="#1D4ED8" strokeWidth="1.8" filter="url(#qsh)" />
    <rect x="210" y="166" width="120" height="20" rx="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="270" y="180" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1E3A5F">DISCOVERY</text>
    <text x="270" y="198" textAnchor="middle" fontSize="8.5" fill="#374151" fontStyle="italic">"What analyses study dark</text>
    <text x="270" y="210" textAnchor="middle" fontSize="8.5" fill="#374151" fontStyle="italic">matter with mono-jet?"</text>
    <line x1="197" y1="218" x2="343" y2="218" stroke="#BFDBFE" strokeWidth="0.9" />
    <text x="270" y="230" textAnchor="middle" fontSize="7.5" fill="#1E3A5F">Cross-group · ranked</text>

    {/* ══ CARD 3 — SUMMARY (green) ══ */}
    <rect x="360" y="158" width="170" height="82" rx="9"
      fill="white" stroke="#047857" strokeWidth="1.8" filter="url(#qsh)" />
    <rect x="383" y="166" width="124" height="20" rx="10" fill="#D1FAE5" stroke="#047857" strokeWidth="1.2" />
    <text x="445" y="180" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#065F46">SUMMARY</text>
    <text x="445" y="198" textAnchor="middle" fontSize="8.5" fill="#374151" fontStyle="italic">"Summarize background</text>
    <text x="445" y="210" textAnchor="middle" fontSize="8.5" fill="#374151" fontStyle="italic">estimation in Analysis A"</text>
    <line x1="372" y1="218" x2="518" y2="218" stroke="#BBF7D0" strokeWidth="0.9" />
    <text x="445" y="230" textAnchor="middle" fontSize="7.5" fill="#065F46">Single-doc · cited answer</text>
  </svg>
);

export default QueryTypesDiagram;
