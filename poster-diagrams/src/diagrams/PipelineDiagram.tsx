import React from 'react';

// Open chevron arrowhead: tip at (x,y), pointing at angle deg (0=right,90=down,180=left,270=up)
const Arr = ({ x, y, deg, color, size = 10, sw = 2.5 }: { x: number; y: number; deg: number; color: string; size?: number; sw?: number }) => {
  const s = size;
  const h = size * 0.55;
  return (
    <path
      d={`M${-s},${-h} L0,0 L${-s},${h}`}
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      transform={`translate(${x},${y}) rotate(${deg})`}
    />
  );
};

const PipelineDiagram = () => {
  return (
    <svg viewBox="0 0 520 894" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="ps" x="-2%" y="-3%" width="104%" height="108%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="ps2" x="-2%" y="-3%" width="106%" height="112%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Title */}
      <text x="260" y="26" textAnchor="middle" fontSize="20" fontWeight="800" fill="#1A202C">How MITRA Processes a Query</text>

      {/* ═══════════ STEP 1: USER QUESTION ═══════════ */}
      {/* Step 1 group: translate(20,40), bar height=72 */}
      <g transform="translate(20, 40)">
        <rect x="0" y="0" width="4" height="72" rx="2" fill="#6D28D9" />
        <text x="14" y="13" fontSize="13" fontWeight="800" fill="#6D28D9">STEP 1</text>
        {/* Speech bubble */}
        <rect x="14" y="20" width="270" height="40" rx="10" fill="white" stroke="#6D28D9" strokeWidth="2.5" filter="url(#ps)" />
        {/* Triangle tail */}
        <polygon points="72,60 82,72 92,60" fill="white" stroke="#6D28D9" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="74,60 82,70 90,60" fill="white" />
        {/* Chat icon inside bubble */}
        <rect x="22" y="28" width="16" height="12" rx="3" fill="#6D28D9" opacity="0.2" stroke="#6D28D9" strokeWidth="1.5" />
        <circle cx="27" cy="34" r="1.5" fill="#6D28D9" />
        <circle cx="31" cy="34" r="1.5" fill="#6D28D9" />
        <circle cx="35" cy="34" r="1.5" fill="#6D28D9" />
        {/* Question text */}
        <text x="48" y="46" fontSize="13" fill="#1A202C" fontWeight="700">"What is the Z' boson mass?"</text>
        {/* Researcher avatar */}
        <circle cx="70" cy="78" r="10" fill="#6D28D9" opacity="0.15" stroke="#6D28D9" strokeWidth="1.5" />
        <circle cx="70" cy="75" r="3.5" fill="#6D28D9" />
        <path d="M64,85 Q64,81 70,81 Q76,81 76,85" fill="#6D28D9" opacity="0.6" />
        <text x="88" y="84" fontSize="11" fill="#4B5563" fontWeight="600">Researcher</text>
      </g>

      {/* Arrow Step 1 → 2 */}
      <path d="M 260 110 L 260 190" fill="none" stroke="#111827" strokeWidth="3" />
      <Arr x={260} y={190} deg={90} color="#111827" />

      {/* ═══════════ STEP 2: ROUTER ═══════════ */}
      {/* Step 2 group: translate(20,163), bar height=100 */}
      <g transform="translate(20, 163)">
        <rect x="0" y="0" width="4" height="100" rx="2" fill="#6D28D9" />
        <text x="14" y="13" fontSize="13" fontWeight="800" fill="#6D28D9">STEP 2 — ROUTER</text>
        <text x="14" y="26" fontSize="11" fill="#6B7280" fontWeight="600">Gemma-3-4b-it classifies the query</text>

        <rect x="14" y="32" width="465" height="66" rx="10" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Diamond */}
        <polygon points="34,44 44,54 34,64 24,54" fill="#6D28D9" opacity="0.2" stroke="#6D28D9" strokeWidth="2" />
        <text x="34" y="58" textAnchor="middle" fontSize="11" fill="#6D28D9" fontWeight="700">?</text>

        <text x="52" y="54" fontSize="12" fill="#111827" fontWeight="600">LLM reads the question and outputs:</text>

        {/* 4 output pills */}
        <g transform="translate(24, 62)">
          <rect x="0" y="0" width="78" height="22" rx="7" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.5" />
          <text x="39" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4C1D95">Analysis</text>
        </g>
        <g transform="translate(110, 62)">
          <rect x="0" y="0" width="80" height="22" rx="7" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.5" />
          <text x="40" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4C1D95">Discovery</text>
        </g>
        <g transform="translate(200, 62)">
          <rect x="0" y="0" width="118" height="22" rx="7" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.5" />
          <text x="59" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4C1D95">target: analysis_1</text>
        </g>
        <g transform="translate(328, 62)">
          <rect x="0" y="0" width="128" height="22" rx="7" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.5" />
          <text x="64" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4C1D95">keywords: Z' mass</text>
        </g>
      </g>

      {/* "If target unknown" dashed note */}
      <g transform="translate(365, 168)">
        <rect x="0" y="0" width="140" height="46" rx="6" fill="#FAFAFA" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="5,3" filter="url(#ps)" />
        <text x="12" y="14" fontSize="11" fontWeight="700" fill="#374151">If target unknown:</text>
        <text x="5" y="27" fontSize="10" fill="#4B5563">Searches analysis summaries</text>
        <text x="7" y="39" fontSize="10" fill="#4B5563">to identify correct collection</text>
      </g>

      {/* Arrow Step 2 → 3 with label */}
      <path d="M 260 270 L 260 335" fill="none" stroke="#111827" strokeWidth="3" />
      <Arr x={260} y={335} deg={90} color="#111827" />
      <text x="270" y="296" fontSize="11" fill="#374151" fontWeight="600">target IDs + search keywords</text>

      {/* ═══════════ STEP 3: RETRIEVER ═══════════ */}
      {/* Step 3 group: translate(20,312), bar height=158 */}
      <g transform="translate(20, 312)">
        <rect x="0" y="0" width="4" height="158" rx="2" fill="#1D4ED8" />
        <text x="14" y="13" fontSize="13" fontWeight="800" fill="#1D4ED8">STEP 3 — RETRIEVER</text>
        <text x="14" y="26" fontSize="11" fill="#6B7280" fontWeight="600">Nomic-Embed + LanceDB + SQLite</text>

        <rect x="14" y="32" width="465" height="124" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Row 1: Keywords → Embed → LanceDB Search */}
        <g transform="translate(24, 48)">
          <rect x="0" y="0" width="126" height="38" rx="5" fill="white" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Magnifier icon */}
          <circle cx="10" cy="12" r="5" fill="none" stroke="#1D4ED8" strokeWidth="1.5" opacity="0.6" />
          <line x1="14" y1="16" x2="18" y2="20" stroke="#1D4ED8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <text x="70" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">Search Keywords</text>
          <text x="70" y="31" textAnchor="middle" fontSize="10" fill="#1D4ED8" fontFamily="monospace">Z prime mass...</text>
        </g>
        <path d="M 153 67 L 170 67" fill="none" stroke="#1D4ED8" strokeWidth="2" />
        <Arr x={170} y={67} deg={0} color="#1D4ED8" size={8} />
        <g transform="translate(176, 48)">
          <rect x="0" y="0" width="92" height="38" rx="5" fill="white" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Vector dots icon */}
          <circle cx="10" cy="10" r="3" fill="#1D4ED8" opacity="0.65" />
          <circle cx="18" cy="16" r="2.5" fill="#1D4ED8" opacity="0.4" />
          <circle cx="9" cy="22" r="2.5" fill="#1D4ED8" opacity="0.5" />
          <line x1="10" y1="10" x2="18" y2="16" stroke="#1D4ED8" strokeWidth="0.8" opacity="0.3" />
          <text x="55" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">Embed</text>
          <text x="55" y="31" textAnchor="middle" fontSize="10" fill="#1D4ED8">[0.23,-0.87]</text>
        </g>
        <path d="M 271 67 L 290 67" fill="none" stroke="#1D4ED8" strokeWidth="2" />
        <Arr x={290} y={67} deg={0} color="#1D4ED8" size={8} />
        <g transform="translate(296, 48)">
          <rect x="0" y="0" width="172" height="38" rx="5" fill="white" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Mini DB icon */}
          <ellipse cx="12" cy="8" rx="6" ry="2.5" fill="#1D4ED8" opacity="0.2" stroke="#1D4ED8" strokeWidth="1" />
          <path d="M6,8 v10 c0,1.5 3,2.5 6,2.5 s6,-1 6,-2.5 v-10" fill="none" stroke="#1D4ED8" strokeWidth="1" opacity="0.5" />
          <text x="100" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">LanceDB Search</text>
          <text x="100" y="31" textAnchor="middle" fontSize="11" fill="#1D4ED8">filtered by analysis_1</text>
        </g>

        {/* Chunk squares */}
        <g transform="translate(24, 96)">
          {[0,1,2,3,4].map(i => (
            <rect key={i} x={i * 22} y="0" width="18" height="20" rx="3" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
          ))}
          <text x="140" y="14" fontSize="11" fill="#1D4ED8" fontWeight="600">20 child chunks found</text>
        </g>

        {/* Expand text */}
        <g transform="translate(24, 120)">
          <rect x="0" y="0" width="14" height="9" rx="2" fill="#1D4ED8" opacity="0.3" />
          <rect x="0" y="13" width="22" height="12" rx="2" fill="#1D4ED8" opacity="0.15" stroke="#1D4ED8" strokeWidth="1" />
          <text x="28" y="12" fontSize="11" fontWeight="700" fill="#1E3A5F">Expand: child_uuid → SQLite → full paragraph</text>
        </g>
      </g>

      {/* Arrow Step 3 → 4 */}
      <path d="M 260 475 L 260 550" fill="none" stroke="#111827" strokeWidth="3" />
      <Arr x={260} y={550} deg={90} color="#111827" />
      <text x="270" y="514" fontSize="11" fill="#374151" fontWeight="600">20 expanded documents</text>

      {/* ═══════════ STEP 4: GRADER ═══════════ */}
      {/* Step 4 group: translate(20,530), bar height=140 */}
      <g transform="translate(20, 530)">
        <rect x="0" y="0" width="4" height="140" rx="2" fill="#B45309" />
        <text x="14" y="13" fontSize="13" fontWeight="800" fill="#92400E">STEP 4 — GRADER</text>
        <text x="14" y="26" fontSize="11" fill="#6B7280" fontWeight="600">BGE-Reranker-v2-m3 (cross-encoder)</text>

        <rect x="14" y="32" width="465" height="106" rx="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Plus icon */}
        <line x1="24" y1="44" x2="44" y2="44" stroke="#B45309" strokeWidth="2.5" />
        <line x1="34" y1="34" x2="34" y2="54" stroke="#B45309" strokeWidth="2" />
        <text x="52" y="48" fontSize="12" fill="#111827" fontWeight="600">Each document scored for relevance:</text>

        {/* Pass row */}
        <g transform="translate(24, 58)">
          {['0.94','0.89','0.82','0.78','0.71'].map((s, i) => (
            <g key={i} transform={`translate(${i * 87}, 0)`}>
              <rect x="0" y="0" width="82" height="26" rx="5" fill="#FEF9EC" stroke="#B45309" strokeWidth="2" />
              <text x="41" y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350F">{s}</text>
              <text x="41" y="24" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857">✓ pass</text>
            </g>
          ))}
        </g>

        {/* Fail row */}
        <g transform="translate(24, 88)">
          {['0.42','0.31','0.18','...'].map((s, i) => (
            <g key={i} transform={`translate(${i * 87}, 0)`}>
              <rect x="0" y="0" width="82" height="26" rx="5" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="1" />
              <text x="41" y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9CA3AF">{s}</text>
              <text x="41" y="24" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B91C1C">✗ fail</text>
            </g>
          ))}
        </g>

        <text x="24" y="130" fontSize="11" fill="#78350F" fontWeight="700">→ Top 5 kept, rest discarded.</text>
        <text x="220" y="130" fontSize="11" fill="#B91C1C" fontWeight="600">(0 pass → rewrite, retry ×2)</text>
      </g>

      {/* ── Gap between Step 4 and Step 5 ── */}
      {/* Retry box sits to the RIGHT of the arrow gap (x=355) — well clear of label */}
      <g transform="translate(355, 676)">
        <rect x="0" y="0" width="128" height="38" rx="6" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5,3" filter="url(#ps)" />
        <path d="M10,17 A7,7 0 1,1 17,24" fill="none" stroke="#B91C1C" strokeWidth="1.5" />
        <polygon points="17,22 17,26 20,24" fill="#B91C1C" />
        <text x="72" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7F1D1D">Retry with</text>
        <text x="72" y="28" textAnchor="middle" fontSize="11" fill="#B91C1C">rewritten query</text>
      </g>

      {/* Retry arrow: curves right and up, tip stops just outside Step 3 box right edge */}
      <path d="M 485 695 C 518 695, 518 375, 490 375" fill="none" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5,3" />
      <Arr x={490} y={375} deg={220} color="#B91C1C" size={8} />

      {/* Arrow Step 4 → 5: centered at x=180 so label sits cleanly left of retry box */}
      <path d="M 180 672 L 180 714" fill="none" stroke="#111827" strokeWidth="3" />
      <Arr x={180} y={714} deg={90} color="#111827" />
      {/* Label above arrowhead, left-aligned */}
      <text x="168" y="700" textAnchor="end" fontSize="11" fill="#374151" fontWeight="600">5 most relevant docs</text>

      {/* ═══════════ STEP 5: SYNTHESIZER ═══════════ */}
      <g transform="translate(20, 722)">
        <rect x="0" y="0" width="4" height="112" rx="2" fill="#047857" />
        <text x="14" y="13" fontSize="13" fontWeight="800" fill="#047857">STEP 5 — SYNTHESIZER</text>
        <text x="14" y="26" fontSize="11" fill="#6B7280" fontWeight="600">Gemma-3-4b-it generates a cited answer</text>

        <rect x="14" y="32" width="465" height="78" rx="10" fill="#ECFDF5" stroke="#047857" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Doc icon */}
        <rect x="24" y="40" width="16" height="22" rx="2" fill="#047857" opacity="0.15" stroke="#047857" strokeWidth="1.5" />
        <line x1="28" y1="47" x2="36" y2="47" stroke="#047857" strokeWidth="1.2" />
        <line x1="28" y1="52" x2="36" y2="52" stroke="#047857" strokeWidth="1" />
        <line x1="28" y1="57" x2="36" y2="57" stroke="#047857" strokeWidth="1" />

        <text x="48" y="52" fontSize="11" fill="#111827" fontWeight="600">LLM reads 5 docs as context, generates cited answer:</text>

        {/* Answer sub-box */}
        <g transform="translate(24, 64)">
          <rect x="0" y="0" width="440" height="38" rx="5" fill="white" stroke="#047857" strokeWidth="1.5" />
          <text x="8" y="14" fontSize="11" fontWeight="800" fill="#065F46">Answer:</text>
          <text x="62" y="14" fontSize="11" fill="#111827" fontStyle="italic">"The Z' boson has a mass at GeV scale..."</text>
          <text x="8" y="31" fontSize="11" fill="#047857" fontWeight="700">[Source: analysis_1.md, Section: Mass Spectrum]</text>
        </g>
      </g>

      {/* GPU VRAM Note — step 5 ends at 722+112=834; note at y=842 */}
      <g transform="translate(20, 842)">
        <rect x="0" y="0" width="480" height="38" rx="8" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="1.5" filter="url(#ps)" />
        <rect x="10" y="8" width="16" height="16" rx="3" fill="#111827" opacity="0.15" stroke="#111827" strokeWidth="1.5" />
        <rect x="13" y="11" width="10" height="10" rx="1" fill="#111827" opacity="0.1" />
        <text x="38" y="17" fontSize="12" fontWeight="700" fill="#374151">GPU (T4, 15GB)</text>
        <text x="38" y="31" fontSize="11" fill="#6B7280">One model at a time; others unloaded to fit VRAM</text>
      </g>
    </svg>
  );
};

export default PipelineDiagram;
