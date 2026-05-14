import React from 'react';

const PipelineDiagram = () => {
  return (
    <svg viewBox="0 0 1120 840" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="ps" x="-2%" y="-3%" width="104%" height="108%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="ps2" x="-2%" y="-3%" width="106%" height="112%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.12" />
        </filter>
        <marker id="ma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#1F2937" />
        </marker>
        <marker id="mr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#DC2626" />
        </marker>
        <marker id="mp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#7C3AED" />
        </marker>
        <marker id="mb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#2563EB" />
        </marker>
      </defs>

      {/* Title */}
      <text x="400" y="34" textAnchor="middle" fontSize="26" fontWeight="800" fill="#1A202C">How MITRA Processes a Query</text>

      {/* ═══════════════════════════════════════════════════ */}
      {/* STEP 1: USER QUESTION                              */}
      {/* ═══════════════════════════════════════════════════ */}
      <g transform="translate(40, 60)">
        <rect x="0" y="0" width="4" height="70" rx="2" fill="#7C3AED" />
        <text x="14" y="14" fontSize="13" fontWeight="800" fill="#7C3AED">STEP 1</text>
        {/* Speech bubble */}
        <rect x="14" y="24" width="280" height="50" rx="12" fill="white" stroke="#7C3AED" strokeWidth="2.5" filter="url(#ps)" />
        {/* Bubble tail */}
        <polygon points="70,74 80,88 90,74" fill="white" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="72,74 80,86 88,74" fill="white" />
        {/* Chat icon inside */}
        <g transform="translate(24, 34)">
          <rect x="0" y="0" width="20" height="16" rx="4" fill="#7C3AED" opacity="0.2" stroke="#7C3AED" strokeWidth="1.5" />
          <circle cx="6" cy="8" r="1.5" fill="#7C3AED" />
          <circle cx="10" cy="8" r="1.5" fill="#7C3AED" />
          <circle cx="14" cy="8" r="1.5" fill="#7C3AED" />
        </g>
        <text x="52" y="54" fontSize="14" fill="#1A202C" fontWeight="700">"What is the Z' boson mass?"</text>
        {/* User icon */}
        <g transform="translate(60, 90)">
          <circle cx="12" cy="12" r="12" fill="#7C3AED" opacity="0.15" stroke="#7C3AED" strokeWidth="1.5" />
          <circle cx="12" cy="9" r="4" fill="#7C3AED" />
          <path d="M5,20 Q5,15 12,15 Q19,15 19,20" fill="#7C3AED" opacity="0.6" />
        </g>
        <text x="90" y="106" fontSize="11" fill="#4B5563" fontWeight="600">Researcher</text>
      </g>

      {/* Arrow Step 1 → Step 2 */}
      <path d="M 340 90 C 380 90 400 90 440 90" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />

      {/* ═══════════════════════════════════════════════════ */}
      {/* STEP 2: ROUTER                                     */}
      {/* ═══════════════════════════════════════════════════ */}
      <g transform="translate(460, 55)">
        <rect x="0" y="0" width="4" height="120" rx="2" fill="#7C3AED" />
        <text x="14" y="14" fontSize="13" fontWeight="800" fill="#7C3AED">STEP 2 — ROUTER</text>
        <text x="14" y="30" fontSize="11" fill="#6B7280" fontWeight="600">Gemma-3-4b-it classifies the query</text>

        <rect x="14" y="40" width="480" height="80" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Brain/Decision icon */}
        <g transform="translate(28, 52)">
          <polygon points="12,0 24,12 12,24 0,12" fill="#7C3AED" opacity="0.2" stroke="#7C3AED" strokeWidth="2" />
          <text x="12" y="16" textAnchor="middle" fontSize="12" fill="#7C3AED" fontWeight="700">?</text>
        </g>
        <text x="60" y="66" fontSize="12" fill="#1F2937" fontWeight="600">LLM reads the question and outputs:</text>

        {/* Classification chips with spacing */}
        <g transform="translate(28, 80)">
          <rect x="0" y="0" width="90" height="26" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="45" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5B21B6">Analysis</text>
        </g>
        <g transform="translate(130, 80)">
          <rect x="0" y="0" width="90" height="26" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="45" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5B21B6">Discovery</text>
        </g>
        <g transform="translate(232, 80)">
          <rect x="0" y="0" width="130" height="26" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="65" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5B21B6">target: analysis_1</text>
        </g>
        <g transform="translate(374, 80)">
          {/* Keyword icon */}
          <rect x="0" y="0" width="105" height="26" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="52" y="17" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5B21B6">keywords: Z' mass</text>
        </g>
      </g>

      {/* Side note: if target unknown - positioned below router, to the right */}
      <g transform="translate(950, 145)">
        <rect x="0" y="0" width="155" height="60" rx="8" fill="#FAFAFA" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="5,3" filter="url(#ps)" />
        <g transform="translate(10, 10)">
          <circle cx="8" cy="8" r="6" fill="none" stroke="#6B7280" strokeWidth="1.5" />
          <line x1="12" y1="12" x2="17" y2="17" stroke="#6B7280" strokeWidth="1.5" />
        </g>
        <text x="32" y="20" fontSize="10" fontWeight="700" fill="#374151">If target unknown:</text>
        <text x="10" y="36" fontSize="9" fill="#4B5563" fontWeight="500">Searches analysis summaries</text>
        <text x="10" y="48" fontSize="9" fill="#4B5563" fontWeight="500">to identify correct collection</text>
      </g>
      <path d="M 940 140 C 945 140 948 155 950 160" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#mp)" />

      {/* Arrow Step 2 → Step 3 */}
      <path d="M 700 180 L 700 210 L 500 210 L 500 250" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="510" y="238" fontSize="12" fill="#374151" fontWeight="600">target IDs + search keywords</text>

      {/* ═══════════════════════════════════════════════════ */}
      {/* STEP 3: RETRIEVER                                  */}
      {/* ═══════════════════════════════════════════════════ */}
      <g transform="translate(80, 235)">
        <rect x="0" y="0" width="4" height="160" rx="2" fill="#2563EB" />
        <text x="14" y="14" fontSize="13" fontWeight="800" fill="#2563EB">STEP 3 — RETRIEVER</text>
        <text x="14" y="30" fontSize="11" fill="#6B7280" fontWeight="600">Nomic-Embed + LanceDB + SQLite</text>

        <rect x="14" y="40" width="820" height="120" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Internal flow: Keywords → Vector → Search → Chunks → Expand */}
        {/* Keywords box */}
        <g transform="translate(30, 55)">
          <rect x="0" y="0" width="135" height="45" rx="6" fill="white" stroke="#93C5FD" strokeWidth="1.5" />
          {/* Text icon - moved to top-right corner */}
          <g transform="translate(105, 6)">
            <line x1="0" y1="3" x2="14" y2="3" stroke="#2563EB" strokeWidth="2" />
            <line x1="0" y1="8" x2="10" y2="8" stroke="#2563EB" strokeWidth="1.5" opacity="0.6" />
            <line x1="0" y1="13" x2="12" y2="13" stroke="#2563EB" strokeWidth="1.5" opacity="0.4" />
          </g>
          <text x="50" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">Search Keywords</text>
          <text x="50" y="36" textAnchor="middle" fontSize="9" fill="#2563EB" fontFamily="monospace">Z prime mass...</text>
        </g>

        <path d="M 160 78 L 185 78" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mb)" />

        {/* Embed box */}
        <g transform="translate(192, 55)">
          <rect x="0" y="0" width="105" height="45" rx="6" fill="white" stroke="#93C5FD" strokeWidth="1.5" />
          {/* Vector icon */}
          <g transform="translate(8, 10)">
            <circle cx="5" cy="5" r="3" fill="#2563EB" opacity="0.7" />
            <circle cx="14" cy="3" r="2.5" fill="#2563EB" opacity="0.5" />
            <circle cx="10" cy="12" r="2" fill="#2563EB" opacity="0.3" />
          </g>
          <text x="62" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">Embed</text>
          <text x="62" y="36" textAnchor="middle" fontSize="9" fill="#2563EB">[0.23, -0.87, ...]</text>
        </g>

        <path d="M 302 78 L 330 78" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mb)" />

        {/* LanceDB Search box */}
        <g transform="translate(337, 55)">
          <rect x="0" y="0" width="155" height="45" rx="6" fill="white" stroke="#93C5FD" strokeWidth="1.5" />
          {/* DB icon */}
          <g transform="translate(8, 8)">
            <ellipse cx="10" cy="4" rx="8" ry="3" fill="#2563EB" opacity="0.2" stroke="#2563EB" strokeWidth="1" />
            <path d="M2,4 v12 c0,2 3.5,3 8,3 s8,-1 8,-3 v-12" fill="none" stroke="#2563EB" strokeWidth="1" />
          </g>
          <text x="90" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">LanceDB Search</text>
          <text x="90" y="36" textAnchor="middle" fontSize="10" fill="#2563EB" fontWeight="500">filtered by analysis_1</text>
        </g>

        <path d="M 498 78 L 525 78" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mb)" />

        {/* 20 chunks visualization */}
        <g transform="translate(532, 55)">
          {[0,1,2,3,4].map(i => (
            <rect key={i} x={i * 24} y="4" width="20" height="28" rx="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.2" />
          ))}
          <text x="60" y="46" textAnchor="middle" fontSize="10" fill="#2563EB" fontWeight="600">20 child chunks found</text>
        </g>

        {/* Expand to parent row */}
        <g transform="translate(30, 108)">
          {/* Expand icon */}
          <g transform="translate(0, 2)">
            <rect x="0" y="0" width="16" height="10" rx="2" fill="#2563EB" opacity="0.3" />
            <rect x="0" y="14" width="24" height="16" rx="2" fill="#2563EB" opacity="0.15" stroke="#2563EB" strokeWidth="1" />
          </g>
          <text x="30" y="12" fontSize="11" fontWeight="700" fill="#1E3A5F">Expand to full paragraph:</text>
          <text x="30" y="28" fontSize="10" fill="#4B5563" fontWeight="500">child_uuid → SQLite Parent_Sections → full paragraph + sibling context</text>
        </g>
      </g>

      {/* Arrow Step 3 → Step 4 */}
      <path d="M 500 400 L 500 455" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="512" y="438" fontSize="12" fill="#374151" fontWeight="600">20 expanded documents</text>

      {/* ═══════════════════════════════════════════════════ */}
      {/* STEP 4: GRADER                                     */}
      {/* ═══════════════════════════════════════════════════ */}
      <g transform="translate(80, 465)">
        <rect x="0" y="0" width="4" height="140" rx="2" fill="#D69E2E" />
        <text x="14" y="14" fontSize="13" fontWeight="800" fill="#B45309">STEP 4 — GRADER</text>
        <text x="14" y="30" fontSize="11" fill="#6B7280" fontWeight="600">BGE-Reranker-v2-m3 (cross-encoder scoring)</text>

        <rect x="14" y="40" width="820" height="100" rx="10" fill="#FFFBEB" stroke="#D69E2E" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Scale/judge icon */}
        <g transform="translate(28, 54)">
          <line x1="0" y1="8" x2="24" y2="8" stroke="#D69E2E" strokeWidth="2.5" />
          <line x1="12" y1="0" x2="12" y2="16" stroke="#D69E2E" strokeWidth="2" />
          <circle cx="4" cy="8" r="3" fill="#D69E2E" opacity="0.3" />
          <circle cx="20" cy="8" r="3" fill="#D69E2E" opacity="0.3" />
        </g>
        <text x="60" y="66" fontSize="12" fill="#1F2937" fontWeight="600">Each document scored for relevance:</text>

        {/* Score cards */}
        <g transform="translate(28, 80)">
          {[
            { s: '0.94', p: true }, { s: '0.89', p: true }, { s: '0.82', p: true },
            { s: '0.78', p: true }, { s: '0.71', p: true },
            { s: '0.42', p: false }, { s: '0.31', p: false }, { s: '0.18', p: false }, { s: '...', p: false },
          ].map((d, i) => (
            <g key={i} transform={`translate(${i * 80}, 0)`}>
              <rect x="0" y="0" width="72" height="30" rx="5"
                fill={d.p ? '#FEF3C7' : '#F9FAFB'}
                stroke={d.p ? '#D69E2E' : '#D1D5DB'}
                strokeWidth={d.p ? 2 : 1} />
              <text x="36" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill={d.p ? '#78350F' : '#9CA3AF'}>{d.s}</text>
              <text x="36" y="26" textAnchor="middle" fontSize="8" fontWeight="600" fill={d.p ? '#059669' : '#DC2626'}>{d.p ? '✓ pass' : '✗ fail'}</text>
            </g>
          ))}
        </g>

        <text x="28" y="128" fontSize="11" fill="#78350F" fontWeight="700">→ Top 5 kept, rest discarded.</text>
        <text x="260" y="128" fontSize="11" fill="#DC2626" fontWeight="600">(If 0 pass → query rewritten, retrieval retries up to 2 times)</text>
      </g>

      {/* Retry side box - far right of grader */}
      <g transform="translate(960, 515)">
        <rect x="0" y="0" width="140" height="45" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" strokeDasharray="5,3" filter="url(#ps)" />
        <g transform="translate(12, 12)">
          <path d="M0,10 A10,10 0 1,1 10,20" fill="none" stroke="#DC2626" strokeWidth="2" />
          <polygon points="10,18 10,22 14,20" fill="#DC2626" />
        </g>
        <text x="85" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#991B1B">Retry with</text>
        <text x="85" y="34" textAnchor="middle" fontSize="11" fill="#DC2626" fontWeight="600">rewritten query</text>
      </g>
      {/* Arrow from grader to retry box */}
      <path d="M 914 545 C 935 545 948 537 955 537" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#mr)" />
      {/* Arrow from retry box back up to retriever */}
      <path d="M 1030 513 L 1030 360 C 1030 310 920 285 910 285" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#mr)" />

      {/* Arrow Step 4 → Step 5 */}
      <path d="M 500 600 L 500 650" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="512" y="635" fontSize="12" fill="#374151" fontWeight="600">5 most relevant documents</text>

      {/* ═══════════════════════════════════════════════════ */}
      {/* STEP 5: SYNTHESIZER                                */}
      {/* ═══════════════════════════════════════════════════ */}
      <g transform="translate(80, 665)">
        <rect x="0" y="0" width="4" height="145" rx="2" fill="#059669" />
        <text x="14" y="14" fontSize="13" fontWeight="800" fill="#059669">STEP 5 — SYNTHESIZER</text>
        <text x="14" y="30" fontSize="11" fill="#6B7280" fontWeight="600">Gemma-3-4b-it generates a cited answer</text>

        <rect x="14" y="40" width="820" height="105" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Document output icon */}
        <g transform="translate(28, 52)">
          <rect x="0" y="0" width="22" height="28" rx="3" fill="#059669" opacity="0.15" stroke="#059669" strokeWidth="1.5" />
          <line x1="5" y1="8" x2="17" y2="8" stroke="#059669" strokeWidth="1.5" />
          <line x1="5" y1="13" x2="15" y2="13" stroke="#059669" strokeWidth="1.2" />
          <line x1="5" y1="18" x2="16" y2="18" stroke="#059669" strokeWidth="1.2" />
          <line x1="5" y1="23" x2="12" y2="23" stroke="#059669" strokeWidth="1" />
        </g>
        <text x="60" y="66" fontSize="12" fill="#1F2937" fontWeight="600">LLM reads 5 documents as context, generates answer with citations:</text>

        {/* Answer output box */}
        <g transform="translate(28, 82)">
          <rect x="0" y="0" width="790" height="48" rx="6" fill="white" stroke="#059669" strokeWidth="1.5" />
          <text x="12" y="16" fontSize="12" fontWeight="800" fill="#065F46">Answer:</text>
          <text x="75" y="16" fontSize="12" fill="#1F2937" fontWeight="500" fontStyle="italic">"The Z' boson has a mass at the GeV scale, with narrow jets and low multiplicity..."</text>
          <text x="12" y="36" fontSize="11" fill="#059669" fontWeight="700">[Source: analysis_1.md, Section: Mass Spectrum]</text>
        </g>
      </g>

      {/* ═══ GPU VRAM Note ═══ */}
      <g transform="translate(960, 690)">
        <rect x="0" y="0" width="155" height="50" rx="8" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="1.5" filter="url(#ps)" />
        <g transform="translate(10, 12)">
          <rect x="0" y="0" width="18" height="18" rx="3" fill="#374151" opacity="0.15" stroke="#374151" strokeWidth="1.5" />
          <rect x="4" y="4" width="10" height="10" rx="1" fill="#374151" opacity="0.1" />
        </g>
        <text x="90" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151">GPU (T4, 15GB)</text>
        <text x="90" y="34" textAnchor="middle" fontSize="9" fill="#6B7280" fontWeight="500">One model at a time;</text>
        <text x="90" y="46" textAnchor="middle" fontSize="9" fill="#6B7280" fontWeight="500">others unloaded</text>
      </g>
    </svg>
  );
};

export default PipelineDiagram;
