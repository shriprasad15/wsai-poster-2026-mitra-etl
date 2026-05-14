import React from 'react';

const DbIcon = ({ color = '#D69E2E', size = 28 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28">
    <ellipse cx="14" cy="6" rx="10" ry="4" fill={`${color}30`} stroke={color} strokeWidth="1.5" />
    <path d="M4,6 v16 c0,2.5 4.5,4 10,4 s10,-1.5 10,-4 v-16" fill="none" stroke={color} strokeWidth="1.5" />
    <ellipse cx="14" cy="14" rx="10" ry="3" fill="none" stroke={color} strokeWidth="0.8" opacity="0.4" />
  </svg>
);

const StorageDiagram = () => {
  return (
    <svg viewBox="0 0 1060 500" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="s1" x="-3%" y="-4%" width="106%" height="112%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="s2" x="-3%" y="-4%" width="108%" height="115%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.13" />
        </filter>
        <marker id="mD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#374151" />
        </marker>
        <marker id="mG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#D69E2E" />
        </marker>
        <marker id="mB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#2563EB" />
        </marker>
        <marker id="mR" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#DC2626" />
        </marker>
        <marker id="mT" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#059669" />
        </marker>
        <linearGradient id="gSql" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" /><stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <linearGradient id="gLance" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" /><stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>

      {/* Title */}
      <text x="480" y="34" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1A202C">Hierarchical Storage Architecture</text>
      <text x="480" y="56" textAnchor="middle" fontSize="13" fill="#64748B">Document Ingestion and Retrieval Flow</text>

      {/* ══════════ INGESTION (top section) ══════════ */}
      <rect x="20" y="70" width="1020" height="260" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="40" y="92" fontSize="14" fontWeight="700" fill="#374151">INGESTION PIPELINE</text>

      {/* Step 1: Raw Doc */}
      <g transform="translate(40, 108)">
        <rect x="0" y="0" width="120" height="75" rx="10" fill="white" stroke="#D69E2E" strokeWidth="2" filter="url(#s1)" />
        <rect x="38" y="6" width="44" height="32" rx="4" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="1" />
        <text x="60" y="26" textAnchor="middle" fontSize="16" fontWeight="700" fill="#92400E" fontFamily="serif">L<tspan fontSize="11" dy="2">A</tspan><tspan dy="-2">T</tspan><tspan fontSize="11" dy="2">E</tspan><tspan dy="-2">X</tspan></text>
        <text x="60" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Raw Document</text>
        <text x="60" y="68" textAnchor="middle" fontSize="10" fill="#64748B">LaTeX / HTML</text>
      </g>

      {/* Arrow */}
      <path d="M 165 145 L 195 145" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#mD)" />

      {/* Step 2: Convert */}
      <g transform="translate(205, 108)">
        <rect x="0" y="0" width="135" height="75" rx="10" fill="white" stroke="#6B7280" strokeWidth="1.5" filter="url(#s1)" />
        {/* Markdown icon */}
        <rect x="48" y="5" width="38" height="20" rx="3" fill="#083FA1" />
        <text x="67" y="19" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">MD</text>
        <text x="67" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Convert to</text>
        <text x="67" y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Markdown</text>
        <text x="67" y="70" textAnchor="middle" fontSize="9" fill="#6B7280" fontFamily="monospace">pandoc / BS4</text>
      </g>

      {/* Arrow */}
      <path d="M 345 145 L 375 145" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#mD)" />

      {/* Step 3: Tag */}
      <g transform="translate(385, 108)">
        <rect x="0" y="0" width="155" height="75" rx="10" fill="white" stroke="#6B7280" strokeWidth="1.5" filter="url(#s1)" />
        {/* Tag icon */}
        <g transform="translate(60, 4)">
          <rect x="0" y="0" width="34" height="18" rx="3" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="1" />
          <text x="17" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill="#78350F">TAG</text>
        </g>
        <text x="77" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Tag Metadata</text>
        <rect x="15" y="50" width="125" height="18" rx="4" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="0.8" />
        <text x="77" y="63" textAnchor="middle" fontSize="9" fill="#78350F" fontFamily="monospace">analysis_id | shifter_id</text>
      </g>

      {/* Split arrow */}
      <path d="M 545 145 L 575 145" fill="none" stroke="#374151" strokeWidth="2" />
      <circle cx="575" cy="145" r="5" fill="#374151" />

      {/* Upper branch: Parent → SQLite */}
      <path d="M 575 145 L 575 120 L 600 120" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#mG)" />

      <g transform="translate(610, 95)">
        <rect x="0" y="0" width="155" height="55" rx="8" fill="url(#gSql)" stroke="#D69E2E" strokeWidth="2" filter="url(#s1)" />
        {/* Document icon */}
        <rect x="10" y="10" width="22" height="28" rx="2" fill="#D69E2E" opacity="0.2" stroke="#D69E2E" strokeWidth="1" />
        <line x1="14" y1="18" x2="28" y2="18" stroke="#D69E2E" strokeWidth="1" />
        <line x1="14" y1="23" x2="26" y2="23" stroke="#D69E2E" strokeWidth="1" />
        <line x1="14" y1="28" x2="27" y2="28" stroke="#D69E2E" strokeWidth="1" />
        <text x="90" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350F">Parent Section</text>
        <text x="90" y="42" textAnchor="middle" fontSize="10" fill="#92400E">Full paragraph text</text>
      </g>

      <path d="M 765 124 L 800 124" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#mG)" />

      {/* SQLite DB */}
      <g transform="translate(800, 92)">
        <rect x="0" y="0" width="160" height="60" rx="8" fill="url(#gSql)" stroke="#D69E2E" strokeWidth="2" filter="url(#s2)" />
        <g transform="translate(12, 12)"><DbIcon color="#D69E2E" size={26} /></g>
        <text x="52" y="26" fontSize="14" fontWeight="700" fill="#78350F">SQLite</text>
        <text x="52" y="44" fontSize="11" fill="#92400E">meta_store.db</text>
      </g>

      {/* Lower branch: Child → Enrich → Embed → LanceDB */}
      <path d="M 575 145 L 575 200 L 600 200" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mB)" />

      <g transform="translate(610, 180)">
        <rect x="0" y="0" width="140" height="52" rx="8" fill="url(#gLance)" stroke="#2563EB" strokeWidth="2" filter="url(#s1)" />
        {/* Chunk icon - small stacked pieces */}
        <rect x="10" y="10" width="20" height="12" rx="2" fill="#2563EB" opacity="0.3" stroke="#2563EB" strokeWidth="0.8" />
        <rect x="10" y="25" width="20" height="12" rx="2" fill="#2563EB" opacity="0.2" stroke="#2563EB" strokeWidth="0.8" />
        <text x="82" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A5F">Child Chunk</text>
        <text x="82" y="42" textAnchor="middle" fontSize="10" fill="#2563EB">512 tokens</text>
      </g>

      <path d="M 680 235 L 680 250 L 620 250 L 620 265" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mB)" />

      <g transform="translate(545, 268)">
        <rect x="0" y="0" width="145" height="52" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" filter="url(#s1)" />
        {/* AI sparkle icon */}
        <circle cx="18" cy="18" r="8" fill="#7C3AED" opacity="0.2" />
        <text x="18" y="22" textAnchor="middle" fontSize="10" fill="#7C3AED">✦</text>
        <text x="82" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5B21B6">Keyword Enrich</text>
        <text x="82" y="40" textAnchor="middle" fontSize="10" fill="#7C3AED">Gemma-3 MapReduce</text>
      </g>

      <path d="M 695 294 L 715 294" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mB)" />

      <g transform="translate(720, 268)">
        <rect x="0" y="0" width="140" height="52" rx="8" fill="url(#gLance)" stroke="#2563EB" strokeWidth="2" filter="url(#s1)" />
        {/* Vector dots icon */}
        <circle cx="18" cy="16" r="3" fill="#2563EB" opacity="0.6" />
        <circle cx="26" cy="22" r="3" fill="#2563EB" opacity="0.4" />
        <circle cx="14" cy="28" r="3" fill="#2563EB" opacity="0.8" />
        <text x="82" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">Embed Vector</text>
        <text x="82" y="40" textAnchor="middle" fontSize="10" fill="#2563EB">Nomic 768-dim</text>
      </g>

      {/* removed stray arrow */}

      {/* LanceDB */}
      <g transform="translate(800, 180)">
        <rect x="0" y="0" width="160" height="60" rx="8" fill="url(#gLance)" stroke="#2563EB" strokeWidth="2" filter="url(#s2)" />
        <g transform="translate(12, 12)"><DbIcon color="#2563EB" size={26} /></g>
        <text x="52" y="26" fontSize="14" fontWeight="700" fill="#1E3A5F">LanceDB</text>
        <text x="52" y="44" fontSize="11" fill="#2563EB">vector store</text>
      </g>
      {/* Connect embed arrow to LanceDB */}
      <path d="M 864 294 L 880 294 L 880 240" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mB)" />

      {/* ══════════ RETRIEVAL (bottom section) ══════════ */}
      <rect x="20" y="345" width="1020" height="115" rx="12" fill="#F0FDF4" stroke="#059669" strokeWidth="1" opacity="0.3" />
      <text x="40" y="368" fontSize="14" fontWeight="700" fill="#065F46">RETRIEVAL FLOW</text>

      {/* Query Vector */}
      <g transform="translate(40, 380)">
        <rect x="0" y="0" width="140" height="55" rx="8" fill="white" stroke="#374151" strokeWidth="2" filter="url(#s1)" />
        {/* Vector arrow icon */}
        <line x1="12" y1="28" x2="28" y2="28" stroke="#374151" strokeWidth="2" markerEnd="url(#mD)" />
        <text x="82" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Query Vector</text>
        <text x="82" y="42" textAnchor="middle" fontSize="10" fill="#64748B">768-dim embedding</text>
      </g>

      <path d="M 185 408 L 210 408" fill="none" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#mB)" />

      {/* LanceDB Search */}
      <g transform="translate(218, 380)">
        <rect x="0" y="0" width="155" height="55" rx="8" fill="url(#gLance)" stroke="#2563EB" strokeWidth="2" filter="url(#s1)" />
        <g transform="translate(8, 14)"><DbIcon color="#2563EB" size={20} /></g>
        <text x="95" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A5F">LanceDB Search</text>
        <text x="95" y="40" textAnchor="middle" fontSize="10" fill="#2563EB">filtered by analysis_id</text>
      </g>

      <path d="M 378 408 L 405 408" fill="none" stroke="#DC2626" strokeWidth="2.5" markerEnd="url(#mR)" />

      {/* child_uuid */}
      <g transform="translate(413, 383)">
        <rect x="0" y="0" width="120" height="50" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.5" filter="url(#s2)" />
        {/* Key icon */}
        <circle cx="18" cy="18" r="6" fill="none" stroke="#DC2626" strokeWidth="1.5" />
        <line x1="22" y1="22" x2="32" y2="32" stroke="#DC2626" strokeWidth="1.5" />
        <text x="70" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#991B1B">child_uuid</text>
        <text x="70" y="38" textAnchor="middle" fontSize="10" fill="#DC2626">bridge key</text>
      </g>

      <path d="M 538 408 L 565 408" fill="none" stroke="#D69E2E" strokeWidth="2.5" markerEnd="url(#mG)" />

      {/* SQLite Lookup */}
      <g transform="translate(573, 380)">
        <rect x="0" y="0" width="160" height="55" rx="8" fill="url(#gSql)" stroke="#D69E2E" strokeWidth="2" filter="url(#s1)" />
        <g transform="translate(8, 12)"><DbIcon color="#D69E2E" size={20} /></g>
        <text x="95" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350F">SQLite Lookup</text>
        <text x="95" y="40" textAnchor="middle" fontSize="10" fill="#92400E">parent_uuid → full text</text>
      </g>

      <path d="M 738 408 L 770 408" fill="none" stroke="#059669" strokeWidth="2.5" markerEnd="url(#mT)" />

      {/* Full Context */}
      <g transform="translate(778, 380)">
        <rect x="0" y="0" width="165" height="55" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" filter="url(#s2)" />
        {/* Brain/LLM icon */}
        <circle cx="20" cy="28" r="10" fill="#059669" opacity="0.15" stroke="#059669" strokeWidth="1" />
        <text x="20" y="32" textAnchor="middle" fontSize="10" fill="#059669">⚡</text>
        <text x="100" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065F46">Full Context</text>
        <text x="100" y="40" textAnchor="middle" fontSize="10" fill="#059669">paragraph → LLM</text>
      </g>

      {/* ═══ Checkpointer (inside retrieval section, right side) ═══ */}
      <g transform="translate(280, 448)">
        <rect x="0" y="0" width="440" height="38" rx="8" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5" filter="url(#s1)" />
        <g transform="translate(14, 6)"><DbIcon color="#059669" size={22} /></g>
        <text x="250" y="24" textAnchor="middle" fontSize="12" fontWeight="600" fill="#065F46">state_checkpoints.db — GPU preemption recovery (LangGraph)</text>
      </g>

      {/* Section accent bars */}
      <rect x="20" y="70" width="8" height="260" rx="4" fill="#D69E2E" opacity="0.8" />
      <rect x="20" y="345" width="8" height="115" rx="4" fill="#059669" opacity="0.8" />
    </svg>
  );
};

export default StorageDiagram;
