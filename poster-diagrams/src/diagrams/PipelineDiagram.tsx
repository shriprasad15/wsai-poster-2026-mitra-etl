import React from 'react';

const PipelineDiagram = () => {
  return (
    <svg viewBox="0 0 600 950" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="ps" x="-2%" y="-2%" width="104%" height="106%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000" floodOpacity="0.07" />
        </filter>
        <filter id="ps2" x="-2%" y="-2%" width="106%" height="110%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.1" />
        </filter>
        <marker id="ma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#1F2937" />
        </marker>
        <marker id="mr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#DC2626" />
        </marker>
        <marker id="mb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#2563EB" />
        </marker>
      </defs>

      {/* Title */}
      <text x="300" y="28" textAnchor="middle" fontSize="20" fontWeight="800" fill="#1A202C">How MITRA Processes a Query</text>

      {/* ═══ STEP 1: Question ═══ */}
      <g transform="translate(30, 48)">
        <rect x="0" y="0" width="4" height="80" rx="2" fill="#7C3AED" />
        <text x="14" y="14" fontSize="12" fontWeight="800" fill="#7C3AED">STEP 1</text>
        <rect x="14" y="22" width="340" height="48" rx="10" fill="white" stroke="#7C3AED" strokeWidth="2.5" filter="url(#ps)" />
        <polygon points="80,70 90,82 100,70" fill="white" stroke="#7C3AED" strokeWidth="2.5" />
        <polygon points="82,70 90,80 98,70" fill="white" />
        <rect x="26" y="32" width="20" height="16" rx="4" fill="#7C3AED" opacity="0.2" stroke="#7C3AED" strokeWidth="1" />
        <circle cx="31" cy="40" r="1.5" fill="#7C3AED" />
        <circle cx="36" cy="40" r="1.5" fill="#7C3AED" />
        <circle cx="41" cy="40" r="1.5" fill="#7C3AED" />
        <text x="54" y="52" fontSize="14" fill="#1A202C" fontWeight="700">"What is the Z' boson mass?"</text>
        {/* User */}
        <circle cx="90" cy="90" r="10" fill="#7C3AED" opacity="0.15" stroke="#7C3AED" strokeWidth="1" />
        <circle cx="90" cy="87" r="3.5" fill="#7C3AED" />
        <path d="M84,96 Q84,92 90,92 Q96,92 96,96" fill="#7C3AED" opacity="0.5" />
        <text x="106" y="94" fontSize="10" fill="#4B5563" fontWeight="600">Researcher</text>
      </g>

      {/* Arrow to Step 2 */}
      <path d="M 200 145 L 200 168" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />

      {/* ═══ STEP 2: Router ═══ */}
      <g transform="translate(30, 175)">
        <rect x="0" y="0" width="4" height="115" rx="2" fill="#7C3AED" />
        <text x="14" y="14" fontSize="12" fontWeight="800" fill="#7C3AED">STEP 2 — ROUTER (Gemma-3)</text>
        <rect x="14" y="22" width="420" height="88" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" filter="url(#ps2)" />
        <g transform="translate(26, 32)">
          <polygon points="10,0 20,10 10,20 0,10" fill="#7C3AED" opacity="0.2" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="10" y="14" textAnchor="middle" fontSize="9" fill="#7C3AED" fontWeight="700">?</text>
        </g>
        <text x="52" y="46" fontSize="12" fill="#1F2937" fontWeight="600">LLM classifies the query and outputs:</text>
        <g transform="translate(26, 58)">
          <rect x="0" y="0" width="75" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
          <text x="37" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5B21B6">Analysis</text>
          <rect x="82" y="0" width="75" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
          <text x="119" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5B21B6">Discovery</text>
          <rect x="164" y="0" width="110" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
          <text x="219" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5B21B6">target: analysis_1</text>
          <rect x="282" y="0" width="100" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
          <text x="332" y="15" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5B21B6">keywords: Z' mass</text>
        </g>
        <text x="26" y="98" fontSize="10" fill="#6B7280" fontWeight="500">Rewrites query into dense search terms</text>
      </g>

      {/* Side: if unknown */}
      <g transform="translate(470, 200)">
        <rect x="0" y="0" width="120" height="55" rx="6" fill="#FAFAFA" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="4,3" filter="url(#ps)" />
        <text x="60" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#374151">If target unknown:</text>
        <text x="60" y="30" textAnchor="middle" fontSize="8" fill="#6B7280">Searches summaries</text>
        <text x="60" y="42" textAnchor="middle" fontSize="8" fill="#6B7280">in DB to identify the</text>
        <text x="60" y="52" textAnchor="middle" fontSize="8" fill="#6B7280">correct collection</text>
      </g>
      <path d="M 450 230 C 460 230 465 227 467 227" fill="none" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="4,3" />

      {/* Arrow to Step 3 */}
      <path d="M 200 295 L 200 320" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="210" y="312" fontSize="11" fill="#374151" fontWeight="600">target IDs + keywords</text>

      {/* ═══ STEP 3: Retriever ═══ */}
      <g transform="translate(30, 328)">
        <rect x="0" y="0" width="4" height="155" rx="2" fill="#2563EB" />
        <text x="14" y="14" fontSize="12" fontWeight="800" fill="#2563EB">STEP 3 — RETRIEVER (Nomic-Embed + LanceDB + SQLite)</text>
        <rect x="14" y="22" width="530" height="130" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Internal flow */}
        <g transform="translate(26, 38)">
          <rect x="0" y="0" width="100" height="38" rx="5" fill="white" stroke="#93C5FD" strokeWidth="1.2" />
          <text x="50" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A5F">Keywords</text>
          <text x="50" y="30" textAnchor="middle" fontSize="8" fill="#2563EB" fontFamily="monospace">Z prime mass</text>
        </g>
        <path d="M 132 57 L 152 57" fill="none" stroke="#2563EB" strokeWidth="1.5" markerEnd="url(#mb)" />
        <g transform="translate(160, 38)">
          <rect x="0" y="0" width="80" height="38" rx="5" fill="white" stroke="#93C5FD" strokeWidth="1.2" />
          <text x="40" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A5F">Embed</text>
          <text x="40" y="30" textAnchor="middle" fontSize="8" fill="#2563EB">[0.23, -0.87...]</text>
        </g>
        <path d="M 246 57 L 266 57" fill="none" stroke="#2563EB" strokeWidth="1.5" markerEnd="url(#mb)" />
        <g transform="translate(274, 38)">
          <rect x="0" y="0" width="115" height="38" rx="5" fill="white" stroke="#93C5FD" strokeWidth="1.2" />
          <text x="57" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A5F">LanceDB Search</text>
          <text x="57" y="30" textAnchor="middle" fontSize="8" fill="#2563EB">filtered: analysis_1</text>
        </g>
        <path d="M 395 57 L 410 57" fill="none" stroke="#2563EB" strokeWidth="1.5" markerEnd="url(#mb)" />
        <g transform="translate(416, 38)">
          {[0,1,2,3].map(i => (
            <rect key={i} x={i * 20} y="2" width="16" height="22" rx="2" fill="#DBEAFE" stroke="#2563EB" strokeWidth="0.8" />
          ))}
          <text x="40" y="34" textAnchor="middle" fontSize="8" fill="#2563EB" fontWeight="600">20 chunks</text>
        </g>

        {/* Expand row */}
        <g transform="translate(26, 90)">
          <rect x="0" y="0" width="14" height="10" rx="2" fill="#2563EB" opacity="0.2" />
          <rect x="0" y="14" width="22" height="14" rx="2" fill="#2563EB" opacity="0.1" stroke="#2563EB" strokeWidth="0.8" />
          <text x="30" y="12" fontSize="10" fontWeight="700" fill="#1E3A5F">Expand to full paragraph:</text>
          <text x="30" y="26" fontSize="9" fill="#4B5563">child_uuid → SQLite → parent text + siblings</text>
        </g>
      </g>

      {/* Arrow to Step 4 */}
      <path d="M 200 490 L 200 518" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="210" y="510" fontSize="11" fill="#374151" fontWeight="600">20 expanded documents</text>

      {/* ═══ STEP 4: Grader ═══ */}
      <g transform="translate(30, 525)">
        <rect x="0" y="0" width="4" height="120" rx="2" fill="#D69E2E" />
        <text x="14" y="14" fontSize="12" fontWeight="800" fill="#B45309">STEP 4 — GRADER (BGE-Reranker cross-encoder)</text>
        <rect x="14" y="22" width="530" height="95" rx="10" fill="#FFFBEB" stroke="#D69E2E" strokeWidth="2.5" filter="url(#ps2)" />

        <text x="26" y="42" fontSize="11" fill="#1F2937" fontWeight="600">Each document scored for relevance:</text>

        <g transform="translate(26, 52)">
          {[
            { s: '0.94', p: true }, { s: '0.89', p: true }, { s: '0.82', p: true },
            { s: '0.78', p: true }, { s: '0.71', p: true },
            { s: '0.42', p: false }, { s: '0.31', p: false }, { s: '...', p: false },
          ].map((d, i) => (
            <g key={i} transform={`translate(${i * 60}, 0)`}>
              <rect x="0" y="0" width="54" height="26" rx="4"
                fill={d.p ? '#FEF3C7' : '#F9FAFB'}
                stroke={d.p ? '#D69E2E' : '#D1D5DB'}
                strokeWidth={d.p ? 1.5 : 0.8} />
              <text x="27" y="12" textAnchor="middle" fontSize="10" fontWeight="700" fill={d.p ? '#78350F' : '#9CA3AF'}>{d.s}</text>
              <text x="27" y="22" textAnchor="middle" fontSize="7" fontWeight="600" fill={d.p ? '#059669' : '#DC2626'}>{d.p ? '✓ pass' : '✗ fail'}</text>
            </g>
          ))}
        </g>
        <text x="26" y="96" fontSize="10" fill="#78350F" fontWeight="700">→ Top 5 kept.</text>
        <text x="110" y="96" fontSize="10" fill="#DC2626" fontWeight="600">(If 0 pass → query rewritten, retries up to 2×)</text>
      </g>

      {/* Retry box */}
      <g transform="translate(470, 598)">
        <rect x="0" y="0" width="115" height="38" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4,3" filter="url(#ps)" />
        <text x="57" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Retry with</text>
        <text x="57" y="30" textAnchor="middle" fontSize="10" fill="#DC2626" fontWeight="600">rewritten query</text>
      </g>
      <path d="M 548 598 C 560 580 570 500 570 450 C 570 400 550 360 544 355" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#mr)" />

      {/* Arrow to Step 5 */}
      <path d="M 200 650 L 200 678" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="210" y="670" fontSize="11" fill="#374151" fontWeight="600">5 most relevant documents</text>

      {/* ═══ STEP 5: Synthesizer ═══ */}
      <g transform="translate(30, 685)">
        <rect x="0" y="0" width="4" height="120" rx="2" fill="#059669" />
        <text x="14" y="14" fontSize="12" fontWeight="800" fill="#059669">STEP 5 — SYNTHESIZER (Gemma-3 generates answer)</text>
        <rect x="14" y="22" width="530" height="95" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" filter="url(#ps2)" />

        <g transform="translate(26, 32)">
          <rect x="0" y="0" width="20" height="24" rx="3" fill="#059669" opacity="0.15" stroke="#059669" strokeWidth="1.2" />
          <line x1="4" y1="7" x2="16" y2="7" stroke="#059669" strokeWidth="1" />
          <line x1="4" y1="12" x2="14" y2="12" stroke="#059669" strokeWidth="1" />
          <line x1="4" y1="17" x2="15" y2="17" stroke="#059669" strokeWidth="1" />
        </g>
        <text x="52" y="48" fontSize="11" fill="#1F2937" fontWeight="600">LLM generates answer with citations:</text>

        <g transform="translate(26, 60)">
          <rect x="0" y="0" width="500" height="42" rx="5" fill="white" stroke="#059669" strokeWidth="1.2" />
          <text x="8" y="14" fontSize="11" fontWeight="800" fill="#065F46">Answer:</text>
          <text x="60" y="14" fontSize="11" fill="#1F2937" fontStyle="italic">"The Z' boson has a mass at the GeV scale, with narrow jets..."</text>
          <text x="8" y="32" fontSize="10" fill="#059669" fontWeight="700">[Source: analysis_1.md, Section: Mass Spectrum]</text>
        </g>
      </g>

      {/* VRAM note */}
      <g transform="translate(350, 830)">
        <rect x="0" y="0" width="210" height="40" rx="6" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="1" filter="url(#ps)" />
        <rect x="10" y="10" width="16" height="16" rx="3" fill="#374151" opacity="0.12" stroke="#374151" strokeWidth="1" />
        <text x="125" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151">GPU Memory (T4, 15GB)</text>
        <text x="125" y="34" textAnchor="middle" fontSize="9" fill="#6B7280">One model at a time; others unloaded</text>
      </g>
    </svg>
  );
};

export default PipelineDiagram;
