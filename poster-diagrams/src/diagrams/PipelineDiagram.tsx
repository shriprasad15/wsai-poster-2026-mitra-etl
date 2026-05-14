import React from 'react';

const PipelineDiagram = () => {
  return (
    <svg viewBox="0 0 820 750" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="ps" x="-3%" y="-3%" width="106%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="ps2" x="-3%" y="-3%" width="108%" height="114%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.12" />
        </filter>
        <marker id="ad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#374151" />
        </marker>
        <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#DC2626" />
        </marker>
        <marker id="ag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#6B7280" />
        </marker>
      </defs>

      {/* Title */}
      <text x="330" y="32" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1A202C">Agentic Pipeline (LangGraph)</text>

      {/* ═══ START ═══ */}
      <g transform="translate(280, 55)">
        <rect x="0" y="0" width="100" height="36" rx="18" fill="#D1FAE5" stroke="#059669" strokeWidth="2" filter="url(#ps)" />
        <text x="50" y="23" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065F46">START</text>
      </g>

      <path d="M 330 93 L 330 115" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#ad)" />

      {/* ═══ ROUTER ═══ */}
      <g transform="translate(100, 120)">
        <rect x="0" y="0" width="460" height="120" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" filter="url(#ps2)" />
        <rect x="0" y="0" width="460" height="5" rx="3" fill="#7C3AED" />
        {/* Icon */}
        <g transform="translate(16, 20)">
          <polygon points="14,0 28,14 14,28 0,14" fill="#7C3AED" opacity="0.25" stroke="#7C3AED" strokeWidth="1.5" />
        </g>
        <text x="56" y="38" fontSize="18" fontWeight="700" fill="#5B21B6">ROUTER</text>
        <text x="56" y="56" fontSize="12" fill="#6B7280">Gemma-3-4b-it (4-bit quantized)</text>
        <text x="16" y="78" fontSize="11" fill="#4B5563">Classifies query domain (analysis / shifter)</text>
        <text x="16" y="94" fontSize="11" fill="#4B5563">Determines query type: Comparative | Discovery | Specific</text>
        <text x="16" y="110" fontSize="11" fill="#4B5563">Resolves target analysis_id(s) via semantic catalog</text>
      </g>

      {/* probe_database side branch */}
      <g transform="translate(610, 145)">
        <rect x="0" y="0" width="185" height="60" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="5,3" filter="url(#ps)" />
        <text x="92" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5B21B6">probe_database</text>
        <text x="92" y="40" textAnchor="middle" fontSize="10" fill="#7C3AED">Global vector search for</text>
        <text x="92" y="52" textAnchor="middle" fontSize="10" fill="#7C3AED">target identification</text>
      </g>
      <path d="M 560 175 C 580 175 590 175 605 175" fill="none" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#ag)" />

      {/* Arrow down */}
      <path d="M 330 243 L 330 270" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#ad)" />
      <text x="340" y="262" fontSize="11" fill="#6B7280">targets + optimised queries</text>

      {/* ═══ RETRIEVER ═══ */}
      <g transform="translate(100, 275)">
        <rect x="0" y="0" width="460" height="120" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" filter="url(#ps2)" />
        <rect x="0" y="0" width="460" height="5" rx="3" fill="#2563EB" />
        {/* Icon - DB */}
        <g transform="translate(16, 18)">
          <ellipse cx="14" cy="6" rx="12" ry="5" fill="#2563EB" opacity="0.2" stroke="#2563EB" strokeWidth="1.3" />
          <path d="M2,6 v14 c0,3 5,5 12,5 s12,-2 12,-5 v-14" fill="none" stroke="#2563EB" strokeWidth="1.3" />
        </g>
        <text x="56" y="38" fontSize="18" fontWeight="700" fill="#1E3A5F">RETRIEVER</text>
        <text x="56" y="56" fontSize="12" fill="#6B7280">Nomic-Embed-Text-v1.5 (768-dim)</text>
        <text x="16" y="78" fontSize="11" fill="#4B5563">Encodes query into 768-dimensional vector</text>
        <text x="16" y="94" fontSize="11" fill="#4B5563">LanceDB returns top-20 child chunks (pre-filtered by target ID)</text>
        <text x="16" y="110" fontSize="11" fill="#4B5563">Each child expanded to full parent section + siblings from SQLite</text>
      </g>

      {/* Arrow down */}
      <path d="M 330 398 L 330 425" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#ad)" />
      <text x="340" y="417" fontSize="11" fill="#6B7280">20 expanded documents</text>

      {/* ═══ GRADER ═══ */}
      <g transform="translate(100, 430)">
        <rect x="0" y="0" width="460" height="105" rx="12" fill="#FFFBEB" stroke="#D69E2E" strokeWidth="2" filter="url(#ps2)" />
        <rect x="0" y="0" width="460" height="5" rx="3" fill="#D69E2E" />
        {/* Icon - filter/scale */}
        <g transform="translate(16, 18)">
          <rect x="0" y="0" width="26" height="4" rx="2" fill="#D69E2E" opacity="0.6" />
          <rect x="4" y="8" width="18" height="4" rx="2" fill="#D69E2E" opacity="0.4" />
          <rect x="8" y="16" width="10" height="4" rx="2" fill="#D69E2E" opacity="0.3" />
        </g>
        <text x="56" y="36" fontSize="18" fontWeight="700" fill="#78350F">GRADER</text>
        <text x="56" y="54" fontSize="12" fill="#6B7280">BGE-Reranker-v2-m3 (cross-encoder)</text>
        <text x="16" y="76" fontSize="11" fill="#4B5563">Scores each (query, document) pair on relevance</text>
        <text x="16" y="92" fontSize="11" fill="#4B5563">Keeps top-5 documents above threshold; retries with rewritten query if none pass</text>
      </g>

      {/* Query Rewrite side branch */}
      <g transform="translate(610, 460)">
        <rect x="0" y="0" width="170" height="48" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5,3" filter="url(#ps)" />
        <text x="85" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991B1B">Query Rewrite</text>
        <text x="85" y="36" textAnchor="middle" fontSize="10" fill="#DC2626">max 2 retries</text>
      </g>
      <path d="M 560 480 C 585 480 595 484 605 484" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#ar)" />
      {/* Retry arrow back up */}
      <path d="M 695 508 C 695 540 695 550 80 550 C 80 350 80 330 100 330" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#ar)" />

      {/* Arrow down */}
      <path d="M 330 538 L 330 565" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#ad)" />
      <text x="340" y="557" fontSize="11" fill="#6B7280">5 graded documents</text>

      {/* ═══ SYNTHESIZER ═══ */}
      <g transform="translate(100, 570)">
        <rect x="0" y="0" width="460" height="105" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" filter="url(#ps2)" />
        <rect x="0" y="0" width="460" height="5" rx="3" fill="#059669" />
        {/* Icon - document */}
        <g transform="translate(16, 18)">
          <rect x="0" y="0" width="22" height="28" rx="3" fill="#059669" opacity="0.15" stroke="#059669" strokeWidth="1.2" />
          <line x1="5" y1="8" x2="17" y2="8" stroke="#059669" strokeWidth="1" />
          <line x1="5" y1="13" x2="15" y2="13" stroke="#059669" strokeWidth="1" />
          <line x1="5" y1="18" x2="16" y2="18" stroke="#059669" strokeWidth="1" />
        </g>
        <text x="56" y="36" fontSize="18" fontWeight="700" fill="#065F46">SYNTHESIZER</text>
        <text x="56" y="54" fontSize="12" fill="#6B7280">Gemma-3-4b-it (streaming generation)</text>
        <text x="16" y="76" fontSize="11" fill="#4B5563">Generates cited answer from parent-text paragraphs</text>
        <text x="16" y="92" fontSize="11" fill="#4B5563">Citations resolved: [Source: filename, Section: name]</text>
      </g>

      {/* Arrow down */}
      <path d="M 330 678 L 330 700" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#ad)" />

      {/* ═══ END ═══ */}
      <g transform="translate(280, 705)">
        <rect x="0" y="0" width="100" height="36" rx="18" fill="#D1FAE5" stroke="#059669" strokeWidth="2" filter="url(#ps)" />
        <text x="50" y="23" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065F46">END</text>
      </g>

      {/* VRAM note bottom-right */}
      <g transform="translate(610, 610)">
        <rect x="0" y="0" width="185" height="50" rx="8" fill="#F0FDF4" stroke="#059669" strokeWidth="1.2" filter="url(#ps)" />
        <text x="92" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">VRAM Management</text>
        <text x="92" y="36" textAnchor="middle" fontSize="10" fill="#059669">Models load/unload on demand</text>
        <text x="92" y="48" textAnchor="middle" fontSize="10" fill="#059669">Tesla T4 — 15 GB</text>
      </g>
    </svg>
  );
};

export default PipelineDiagram;
