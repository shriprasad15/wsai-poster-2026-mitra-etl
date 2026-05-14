import React from 'react';

const PipelineDiagram = () => {
  return (
    <svg viewBox="0 0 1100 700" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="ps" x="-2%" y="-3%" width="104%" height="108%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000" floodOpacity="0.07" />
        </filter>
        <filter id="ps2" x="-2%" y="-3%" width="106%" height="112%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.1" />
        </filter>
        <marker id="ma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#374151" />
        </marker>
        <marker id="mr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#DC2626" />
        </marker>
      </defs>

      {/* Title */}
      <text x="550" y="30" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1A202C">How MITRA Processes a Query</text>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* STEP 1: USER ASKS A QUESTION */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <g transform="translate(30, 50)">
        <text x="0" y="14" fontSize="12" fontWeight="700" fill="#7C3AED">STEP 1</text>
        {/* Speech bubble */}
        <rect x="0" y="22" width="300" height="50" rx="10" fill="white" stroke="#7C3AED" strokeWidth="2.5" filter="url(#ps)" />
        <polygon points="60,72 70,85 80,72" fill="white" stroke="#7C3AED" strokeWidth="2" />
        <polygon points="62,72 70,83 78,72" fill="white" />
        {/* User avatar small */}
        <circle cx="70" cy="105" r="12" fill="#7C3AED" opacity="0.2" />
        <circle cx="70" cy="100" r="4" fill="#7C3AED" />
        <path d="M62,112 Q62,106 70,106 Q78,106 78,112" fill="#7C3AED" opacity="0.6" />
        <text x="15" y="52" fontSize="14" fill="#1A202C" fontWeight="700">"What is the Z' boson mass?"</text>
        <text x="90" y="108" fontSize="10" fill="#6B7280">Researcher</text>
      </g>

      {/* Arrow to Step 2 */}
      <path d="M 335 75 C 370 75 380 75 400 75" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* STEP 2: ROUTER CLASSIFIES */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <g transform="translate(410, 50)">
        <text x="0" y="14" fontSize="12" fontWeight="700" fill="#7C3AED">STEP 2 — ROUTER (Gemma-3)</text>
        <rect x="0" y="22" width="320" height="100" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" filter="url(#ps2)" />
        <text x="15" y="46" fontSize="12" fill="#1F2937" fontWeight="500">The LLM reads the question and decides:</text>
        {/* Output classification chips */}
        <g transform="translate(15, 55)">
          <rect x="0" y="0" width="80" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1" />
          <text x="40" y="15" textAnchor="middle" fontSize="10" fontWeight="600" fill="#5B21B6">Analysis</text>
        </g>
        <g transform="translate(90, 55)">
          <rect x="0" y="0" width="80" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1" />
          <text x="40" y="15" textAnchor="middle" fontSize="10" fontWeight="600" fill="#5B21B6">Discovery</text>
        </g>
        <g transform="translate(180, 55)">
          <rect x="0" y="0" width="120" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1" />
          <text x="60" y="15" textAnchor="middle" fontSize="10" fontWeight="600" fill="#5B21B6">target: analysis_1</text>
        </g>
        <text x="15" y="100" fontSize="10" fill="#6B7280">Also rewrites query into search keywords: "Z prime boson mass GeV"</text>
      </g>

      {/* If target unknown - side note */}
      <g transform="translate(780, 55)">
        <rect x="0" y="0" width="200" height="65" rx="8" fill="#F9FAFB" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="4,3" filter="url(#ps)" />
        <text x="100" y="18" textAnchor="middle" fontSize="10" fontWeight="600" fill="#4B5563">If target unknown:</text>
        <text x="100" y="34" textAnchor="middle" fontSize="10" fill="#6B7280">Searches analysis summaries</text>
        <text x="100" y="48" textAnchor="middle" fontSize="10" fill="#6B7280">in DB to identify the right</text>
        <text x="100" y="60" textAnchor="middle" fontSize="10" fill="#6B7280">document collection</text>
      </g>
      <path d="M 730 92 C 750 92 760 87 775 87" fill="none" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="4,3" />

      {/* Arrow down to Step 3 */}
      <path d="M 550 155 L 550 180" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* STEP 3: RETRIEVER SEARCHES */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <g transform="translate(100, 190)">
        <text x="0" y="14" fontSize="12" fontWeight="700" fill="#2563EB">STEP 3 — RETRIEVER (Nomic-Embed + LanceDB + SQLite)</text>
        <rect x="0" y="22" width="700" height="130" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" filter="url(#ps2)" />

        {/* Sub-step: Query → Vector */}
        <g transform="translate(15, 35)">
          <rect x="0" y="0" width="130" height="40" rx="6" fill="white" stroke="#93C5FD" strokeWidth="1" />
          <text x="65" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E3A5F">Search Keywords</text>
          <text x="65" y="30" textAnchor="middle" fontSize="9" fill="#6B7280" fontFamily="monospace">Z prime mass dark...</text>
        </g>
        <path d="M 150 55 L 170 55" fill="none" stroke="#2563EB" strokeWidth="1.5" markerEnd="url(#ma)" />
        <g transform="translate(175, 35)">
          <rect x="0" y="0" width="90" height="40" rx="6" fill="white" stroke="#93C5FD" strokeWidth="1" />
          <text x="45" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E3A5F">Embed</text>
          <text x="45" y="30" textAnchor="middle" fontSize="9" fill="#2563EB">[0.23, -0.87, ...]</text>
        </g>
        <path d="M 270 55 L 290 55" fill="none" stroke="#2563EB" strokeWidth="1.5" markerEnd="url(#ma)" />

        {/* Sub-step: Vector search in LanceDB */}
        <g transform="translate(295, 35)">
          <rect x="0" y="0" width="145" height="40" rx="6" fill="white" stroke="#93C5FD" strokeWidth="1" />
          <text x="72" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E3A5F">LanceDB Search</text>
          <text x="72" y="30" textAnchor="middle" fontSize="9" fill="#2563EB">filtered: analysis_1 only</text>
        </g>
        <path d="M 445 55 L 465 55" fill="none" stroke="#2563EB" strokeWidth="1.5" markerEnd="url(#ma)" />

        {/* Sub-step: 20 child chunks found */}
        <g transform="translate(470, 32)">
          {/* Mini chunks */}
          {[0,1,2,3,4].map(i => (
            <rect key={i} x={i * 22} y="0" width="18" height="24" rx="2" fill="#DBEAFE" stroke="#2563EB" strokeWidth="0.8" />
          ))}
          <text x="55" y="38" textAnchor="middle" fontSize="9" fill="#2563EB">20 child chunks</text>
        </g>

        {/* Sub-step: Expand to parent */}
        <g transform="translate(15, 85)">
          <text x="0" y="12" fontSize="10" fill="#1E3A5F" fontWeight="600">Expand each chunk to full paragraph:</text>
          <rect x="250" y="0" width="420" height="30" rx="4" fill="white" stroke="#93C5FD" strokeWidth="1" />
          <text x="260" y="12" fontSize="9" fill="#374151">child_uuid → SQLite Parent_Sections → full paragraph text + sibling context</text>
          <text x="260" y="24" fontSize="9" fill="#6B7280">Result: 20 documents with complete context (not just tiny 512-token snippets)</text>
        </g>
      </g>

      {/* Arrow down to Step 4 */}
      <path d="M 450 348 L 450 375" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="460" y="367" fontSize="12" fill="#374151" fontWeight="600">20 expanded documents</text>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* STEP 4: GRADER SCORES */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <g transform="translate(100, 380)">
        <text x="0" y="14" fontSize="12" fontWeight="700" fill="#D69E2E">STEP 4 — GRADER (BGE-Reranker cross-encoder)</text>
        <rect x="0" y="22" width="700" height="110" rx="10" fill="#FFFBEB" stroke="#D69E2E" strokeWidth="2.5" filter="url(#ps2)" />

        <text x="15" y="44" fontSize="12" fill="#1F2937" fontWeight="500">Each document scored for relevance to the original question:</text>

        {/* Scored documents visualization */}
        <g transform="translate(15, 55)">
          {[
            { score: '0.94', pass: true },
            { score: '0.89', pass: true },
            { score: '0.82', pass: true },
            { score: '0.78', pass: true },
            { score: '0.71', pass: true },
            { score: '0.42', pass: false },
            { score: '0.31', pass: false },
            { score: '0.18', pass: false },
            { score: '...', pass: false },
          ].map((d, i) => (
            <g key={i} transform={`translate(${i * 72}, 0)`}>
              <rect x="0" y="0" width="65" height="28" rx="4"
                fill={d.pass ? '#FEF3C7' : '#F9FAFB'}
                stroke={d.pass ? '#D69E2E' : '#E5E7EB'}
                strokeWidth={d.pass ? 1.2 : 0.8} />
              <text x="32" y="12" textAnchor="middle" fontSize="10" fontWeight="600" fill={d.pass ? '#78350F' : '#9CA3AF'}>{d.score}</text>
              <text x="32" y="24" textAnchor="middle" fontSize="8" fill={d.pass ? '#059669' : '#DC2626'}>{d.pass ? '✓ pass' : '✗ below'}</text>
            </g>
          ))}
        </g>
        <text x="15" y="100" fontSize="10" fill="#78350F" fontWeight="600">→ Top 5 documents kept. Rest discarded.</text>
        <text x="320" y="100" fontSize="10" fill="#DC2626">(If 0 pass: query is rewritten and retrieval retries, max 2 times)</text>
      </g>

      {/* Retry arrow */}
      <g transform="translate(820, 420)">
        <rect x="0" y="0" width="140" height="40" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4,3" />
        <text x="70" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Retry with</text>
        <text x="70" y="30" textAnchor="middle" fontSize="10" fill="#DC2626">rewritten query</text>
      </g>
      <path d="M 800 460 C 820 460 830 440 825 440" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#mr)" />
      <path d="M 890 420 C 890 380 890 330 800 215" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#mr)" />

      {/* Arrow down to Step 5 */}
      <path d="M 450 498 L 450 525" fill="none" stroke="#1F2937" strokeWidth="2.5" markerEnd="url(#ma)" />
      <text x="460" y="517" fontSize="12" fill="#374151" fontWeight="600">5 most relevant documents</text>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* STEP 5: SYNTHESIZER GENERATES ANSWER */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <g transform="translate(100, 530)">
        <text x="0" y="14" fontSize="12" fontWeight="700" fill="#059669">STEP 5 — SYNTHESIZER (Gemma-3 generates answer)</text>
        <rect x="0" y="22" width="700" height="120" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" filter="url(#ps2)" />

        <text x="15" y="44" fontSize="12" fill="#1F2937" fontWeight="500">LLM reads the 5 documents as context, then generates an answer with citations:</text>

        {/* Answer box */}
        <g transform="translate(15, 55)">
          <rect x="0" y="0" width="670" height="55" rx="6" fill="white" stroke="#059669" strokeWidth="1.2" />
          <text x="10" y="16" fontSize="11" fontWeight="700" fill="#065F46">Generated Answer:</text>
          <text x="10" y="32" fontSize="12" fill="#1F2937" fontStyle="italic" fontWeight="500">"The Z' boson has a mass at the GeV scale, characterized by</text>
          <text x="10" y="46" fontSize="12" fill="#1F2937" fontStyle="italic" fontWeight="500">narrow jets with low charged-particle multiplicity..."</text>
        </g>

        {/* Citation */}
        <text x="15" y="125" fontSize="11" fill="#059669" fontWeight="700">[Source: analysis_1.md, Section: Mass Spectrum]</text>
      </g>

      {/* ═══ VRAM note ═══ */}
      <g transform="translate(820, 560)">
        <rect x="0" y="0" width="175" height="55" rx="8" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="1" filter="url(#ps)" />
        <text x="87" y="18" textAnchor="middle" fontSize="10" fontWeight="600" fill="#374151">GPU Memory (T4, 15GB)</text>
        <text x="87" y="34" textAnchor="middle" fontSize="9" fill="#6B7280">Only one model loaded</text>
        <text x="87" y="46" textAnchor="middle" fontSize="9" fill="#6B7280">at a time; others unloaded</text>
      </g>

      {/* Step numbers on left margin */}
      <rect x="0" y="50" width="4" height="70" rx="2" fill="#7C3AED" />
      <rect x="0" y="190" width="4" height="130" rx="2" fill="#7C3AED" />
      <rect x="0" y="190" width="4" height="130" rx="2" fill="#2563EB" />
      <rect x="0" y="380" width="4" height="110" rx="2" fill="#D69E2E" />
      <rect x="0" y="530" width="4" height="120" rx="2" fill="#059669" />
    </svg>
  );
};

export default PipelineDiagram;
