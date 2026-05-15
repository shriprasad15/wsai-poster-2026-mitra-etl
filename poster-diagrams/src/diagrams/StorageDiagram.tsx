import React from 'react';

const DbIcon = ({ color = '#D69E2E', size = 22 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 22 22">
    <ellipse cx="11" cy="5" rx="8" ry="3.5" fill={`${color}30`} stroke={color} strokeWidth="1.3" />
    <path d="M3,5 v12 c0,2 3.5,3.5 8,3.5 s8,-1.5 8,-3.5 v-12" fill="none" stroke={color} strokeWidth="1.3" />
  </svg>
);

const StorageDiagram = () => {
  return (
    <svg viewBox="0 0 600 750" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="s1" x="-2%" y="-2%" width="104%" height="106%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000" floodOpacity="0.07" />
        </filter>
        <filter id="s2" x="-2%" y="-2%" width="106%" height="110%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.1" />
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
        <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" /><stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <linearGradient id="gL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" /><stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>

      {/* Title */}
      <text x="300" y="28" textAnchor="middle" fontSize="20" fontWeight="800" fill="#1A202C">Hierarchical Storage Architecture</text>

      {/* ═══ INGESTION SECTION (vertical flow) ═══ */}
      <rect x="15" y="42" width="570" height="370" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="15" y="42" width="6" height="370" rx="3" fill="#D69E2E" />
      <text x="35" y="60" fontSize="13" fontWeight="700" fill="#374151">INGESTION PIPELINE</text>

      {/* Step 1: Raw Doc */}
      <g transform="translate(35, 72)">
        <rect x="0" y="0" width="210" height="55" rx="8" fill="white" stroke="#D69E2E" strokeWidth="2" filter="url(#s1)" />
        <rect x="8" y="8" width="36" height="20" rx="3" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="1" />
        <text x="26" y="22" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400E" fontFamily="serif">LaTeX</text>
        <rect x="50" y="8" width="36" height="20" rx="3" fill="#E44D26" />
        <text x="68" y="22" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFF">HTML</text>
        <text x="105" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1A202C">Raw Document</text>
      </g>

      {/* Arrow down */}
      <path d="M 140 130 L 140 148" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#mD)" />

      {/* Step 2: Convert */}
      <g transform="translate(35, 155)">
        <rect x="0" y="0" width="210" height="48" rx="8" fill="white" stroke="#6B7280" strokeWidth="1.5" filter="url(#s1)" />
        <rect x="8" y="8" width="30" height="16" rx="3" fill="#083FA1" />
        <text x="23" y="20" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFF">MD</text>
        <text x="120" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Convert to Markdown</text>
        <text x="120" y="38" textAnchor="middle" fontSize="10" fill="#6B7280">pandoc / BeautifulSoup</text>
      </g>

      {/* Arrow down */}
      <path d="M 140 206 L 140 220" fill="none" stroke="#374151" strokeWidth="2" markerEnd="url(#mD)" />

      {/* Step 3: Tag */}
      <g transform="translate(35, 225)">
        <rect x="0" y="0" width="210" height="48" rx="8" fill="white" stroke="#6B7280" strokeWidth="1.5" filter="url(#s1)" />
        <rect x="8" y="8" width="32" height="16" rx="3" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="0.8" />
        <text x="24" y="20" textAnchor="middle" fontSize="7" fontWeight="700" fill="#78350F">TAG</text>
        <text x="120" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Tag with Metadata</text>
        <text x="120" y="38" textAnchor="middle" fontSize="10" fill="#78350F" fontFamily="monospace">analysis_id | shifter_id</text>
      </g>

      {/* Split */}
      <path d="M 140 276 L 140 295" fill="none" stroke="#374151" strokeWidth="2" />
      <circle cx="140" cy="298" r="4" fill="#374151" />

      {/* Left branch: Parent → SQLite */}
      <path d="M 140 298 L 60 298 L 60 318" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#mG)" />
      <g transform="translate(15, 322)">
        <rect x="0" y="0" width="150" height="42" rx="6" fill="url(#gS)" stroke="#D69E2E" strokeWidth="2" filter="url(#s1)" />
        <text x="75" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350F">Parent Section</text>
        <text x="75" y="34" textAnchor="middle" fontSize="10" fill="#92400E">Full paragraph → SQLite</text>
      </g>

      {/* Right branch: Child → Enrich → Embed → LanceDB */}
      <path d="M 140 298 L 420 298 L 420 318" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mB)" />
      <g transform="translate(330, 322)">
        <rect x="0" y="0" width="150" height="42" rx="6" fill="url(#gL)" stroke="#2563EB" strokeWidth="2" filter="url(#s1)" />
        <text x="75" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">Child Chunk</text>
        <text x="75" y="34" textAnchor="middle" fontSize="10" fill="#2563EB">512 tokens → LanceDB</text>
      </g>

      {/* SQLite + LanceDB side by side at bottom of ingestion */}
      <path d="M 90 367 L 90 382" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#mG)" />
      <g transform="translate(20, 385)">
        <rect x="0" y="0" width="130" height="22" rx="4" fill="url(#gS)" stroke="#D69E2E" strokeWidth="1.5" />
        <g transform="translate(6, 2)"><DbIcon color="#D69E2E" size={16} /></g>
        <text x="75" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F">SQLite (meta_store)</text>
      </g>

      <path d="M 405 367 L 405 382" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mB)" />
      <g transform="translate(340, 385)">
        <rect x="0" y="0" width="130" height="22" rx="4" fill="url(#gL)" stroke="#2563EB" strokeWidth="1.5" />
        <g transform="translate(6, 2)"><DbIcon color="#2563EB" size={16} /></g>
        <text x="75" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A5F">LanceDB (vectors)</text>
      </g>

      {/* ═══ RETRIEVAL SECTION ═══ */}
      <rect x="15" y="425" width="570" height="250" rx="10" fill="#F0FDF4" stroke="#059669" strokeWidth="1" opacity="0.4" />
      <rect x="15" y="425" width="6" height="250" rx="3" fill="#059669" />
      <text x="35" y="445" fontSize="13" fontWeight="700" fill="#065F46">RETRIEVAL FLOW</text>

      {/* Vertical retrieval steps */}
      <g transform="translate(35, 458)">
        <rect x="0" y="0" width="180" height="40" rx="6" fill="white" stroke="#374151" strokeWidth="2" filter="url(#s1)" />
        <text x="90" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Query Vector</text>
        <text x="90" y="32" textAnchor="middle" fontSize="10" fill="#64748B">768-dim embedding</text>
      </g>
      <path d="M 125 500 L 125 515" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#mB)" />

      <g transform="translate(35, 520)">
        <rect x="0" y="0" width="180" height="40" rx="6" fill="url(#gL)" stroke="#2563EB" strokeWidth="2" filter="url(#s1)" />
        <g transform="translate(6, 8)"><DbIcon color="#2563EB" size={18} /></g>
        <text x="105" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A5F">LanceDB Search</text>
        <text x="105" y="32" textAnchor="middle" fontSize="10" fill="#2563EB">filtered by analysis_id</text>
      </g>
      <path d="M 125 562 L 125 577" fill="none" stroke="#DC2626" strokeWidth="2.5" markerEnd="url(#mR)" />

      <g transform="translate(35, 582)">
        <rect x="0" y="0" width="180" height="38" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.5" filter="url(#s2)" />
        <text x="90" y="16" textAnchor="middle" fontSize="13" fontWeight="800" fill="#991B1B">child_uuid</text>
        <text x="90" y="30" textAnchor="middle" fontSize="10" fill="#DC2626">bridge key</text>
      </g>

      {/* Arrow right to SQLite lookup */}
      <path d="M 220 600 C 260 600 280 600 320 600" fill="none" stroke="#D69E2E" strokeWidth="2" markerEnd="url(#mG)" />

      <g transform="translate(330, 582)">
        <rect x="0" y="0" width="180" height="38" rx="6" fill="url(#gS)" stroke="#D69E2E" strokeWidth="2" filter="url(#s1)" />
        <g transform="translate(6, 6)"><DbIcon color="#D69E2E" size={18} /></g>
        <text x="105" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350F">SQLite Lookup</text>
        <text x="105" y="30" textAnchor="middle" fontSize="10" fill="#92400E">parent_uuid → full text</text>
      </g>
      <path d="M 420 622 L 420 640" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#mT)" />

      <g transform="translate(330, 644)">
        <rect x="0" y="0" width="180" height="38" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2" filter="url(#s2)" />
        <text x="90" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">Full Context</text>
        <text x="90" y="30" textAnchor="middle" fontSize="10" fill="#059669">paragraph → LLM</text>
      </g>

      {/* Checkpointer */}
      <g transform="translate(120, 700)">
        <rect x="0" y="0" width="360" height="26" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5" />
        <g transform="translate(10, 3)"><DbIcon color="#059669" size={16} /></g>
        <text x="190" y="17" textAnchor="middle" fontSize="10" fontWeight="600" fill="#065F46">state_checkpoints.db — GPU preemption recovery</text>
      </g>
    </svg>
  );
};

export default StorageDiagram;
