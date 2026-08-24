import React from 'react';

const DbIcon = ({ color = '#B45309', size = 24 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <ellipse cx="12" cy="5" rx="9" ry="3.5" fill={`${color}30`} stroke={color} strokeWidth="1.3" />
    <path d="M3,5 v14 c0,2 4,3.5 9,3.5 s9,-1.5 9,-3.5 v-14" fill="none" stroke={color} strokeWidth="1.3" />
    <ellipse cx="12" cy="12" rx="9" ry="2.5" fill="none" stroke={color} strokeWidth="0.8" opacity="0.4" />
  </svg>
);

// Arrow head: tip at (x,y), pointing in direction `deg` (0=right, 90=down, 180=left, 270=up)
// Open chevron arrowhead: tip at (x,y), pointing at angle deg (0=right,90=down,180=left,270=up)
// translate(4,0) shifts head forward so path line visually enters the chevron
const Arr = ({ x, y, deg, color, size = 10, sw = 2.2 }: { x: number; y: number; deg: number; color: string; size?: number; sw?: number }) => {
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

const StorageDiagram = () => {
  return (
    <svg viewBox="0 0 520 683" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="s1" x="-3%" y="-4%" width="106%" height="112%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="s2" x="-3%" y="-4%" width="108%" height="115%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.13" />
        </filter>
        <linearGradient id="gSql" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" /><stop offset="100%" stopColor="#FEF9EC" />
        </linearGradient>
        <linearGradient id="gLance" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" /><stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>

      {/* Title */}
      <text x="260" y="22" textAnchor="middle" fontSize="19" fontWeight="800" fill="#1A202C">Hierarchical Storage Architecture</text>
      <text x="260" y="38" textAnchor="middle" fontSize="12" fill="#64748B">Document Ingestion and Retrieval Flow</text>

      {/* ══════════ INGESTION PIPELINE ══════════ */}
      {/* height=500 so LanceDB bottom (y=492+50=542) fits with padding */}
      <rect x="13" y="50" width="494" height="500" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="13" y="50" width="7" height="500" rx="4" fill="#B45309" opacity="0.8" />
      <text x="32" y="68" fontSize="13" fontWeight="700" fill="#374151">INGESTION PIPELINE</text>

      {/* Step 1: Raw Doc */}
      <g transform="translate(160, 78)">
        <rect x="0" y="0" width="200" height="50" rx="10" fill="white" stroke="#B45309" strokeWidth="2" filter="url(#s1)" />
        {/* File icon */}
        <g transform="translate(8, 8)">
          <rect x="0" y="0" width="16" height="20" rx="2" fill="#FEF9EC" stroke="#B45309" strokeWidth="1" />
          <line x1="3" y1="7" x2="13" y2="7" stroke="#B45309" strokeWidth="1" opacity="0.7" />
          <line x1="3" y1="11" x2="11" y2="11" stroke="#B45309" strokeWidth="1" opacity="0.7" />
          <line x1="3" y1="15" x2="12" y2="15" stroke="#B45309" strokeWidth="1" opacity="0.7" />
        </g>
        <rect x="65" y="5" width="93" height="22" rx="3" fill="#FEF9EC" stroke="#B45309" strokeWidth="1" />
        <text x="112" y="21" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400E" fontFamily="serif">LaTeX / HTML</text>
        <text x="112" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Raw Document</text>
        {/* <text x="112" y="47" textAnchor="middle" fontSize="11" fill="#64748B">LaTeX / HTML</text> */}
      </g>

      <path d="M 260 128 L 260 143" fill="none" stroke="#374151" strokeWidth="2.5" />
      <Arr x={260} y={143} deg={90} color="#374151" />

      {/* Step 2: Convert */}
      <g transform="translate(160, 143)">
        <rect x="0" y="0" width="200" height="50" rx="10" fill="white" stroke="#6B7280" strokeWidth="1.5" filter="url(#s1)" />
        {/* Small LaTeX→MD icon, top-left corner of box */}
        <g transform="translate(6, 6)">
          <rect x="0" y="0" width="22" height="14" rx="2" fill="#FEF9EC" stroke="#B45309" strokeWidth="0.8" />
          <text x="11" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#92400E" fontFamily="serif">LaTeX</text>
          <line x1="24" y1="7" x2="30" y2="7" stroke="#6B7280" strokeWidth="1.2" />
          <Arr x={30} y={7} deg={0} color="#6B7280" size={5} sw={1.2} />
          <rect x="32" y="0" width="14" height="14" rx="2" fill="#083FA1" stroke="#062D75" strokeWidth="0.8" />
          <text x="39" y="10" textAnchor="middle" fontSize="6" fontWeight="700" fill="#FFF">MD</text>
        </g>
        <text x="108" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Convert to Markdown</text>
        <text x="108" y="44" textAnchor="middle" fontSize="11" fill="#6B7280" fontFamily="monospace">pandoc / BS4</text>
      </g>

      <path d="M 260 193 L 260 208" fill="none" stroke="#374151" strokeWidth="2.5" />
      <Arr x={260} y={208} deg={90} color="#374151" />

      {/* Step 3: Tag — height=60 to contain pill */}
      <g transform="translate(160, 208)">
        <rect x="0" y="0" width="200" height="60" rx="10" fill="white" stroke="#6B7280" strokeWidth="1.5" filter="url(#s1)" />
        {/* Label icon */}
        <g transform="translate(8, 14)">
          <path d="M0,0 L12,0 L16,8 L12,16 L0,16 L0,0 z" fill="#FEF9EC" stroke="#B45309" strokeWidth="1" />
          <circle cx="4" cy="8" r="2" fill="#B45309" opacity="0.6" />
        </g>
        <g transform="translate(81, 4)">
          <rect x="0" y="0" width="38" height="18" rx="3" fill="#FEF9EC" stroke="#B45309" strokeWidth="1" />
          <text x="19" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill="#78350F">TAG</text>
        </g>
        <text x="102" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Tag Metadata</text>
        <rect x="18" y="41" width="164" height="16" rx="4" fill="#FEF9EC" stroke="#B45309" strokeWidth="0.8" />
        <text x="100" y="53" textAnchor="middle" fontSize="11" fill="#78350F" fontFamily="monospace">analysis_id | shifter_id</text>
      </g>

      {/* Split — starts at y=268 (Tag box bottom: 208+60) */}
      <path d="M 260 268 L 260 282" fill="none" stroke="#374151" strokeWidth="2.5" />
      <circle cx="260" cy="282" r="4" fill="#374151" />

      {/* Left branch → Parent Section */}
      <path d="M 260 282 L 130 282 L 130 297" fill="none" stroke="#B45309" strokeWidth="2" />
      <Arr x={130} y={297} deg={90} color="#B45309" />

      <g transform="translate(28, 297)">
        <rect x="0" y="0" width="204" height="50" rx="8" fill="url(#gSql)" stroke="#B45309" strokeWidth="2" filter="url(#s1)" />
        {/* Document lines icon */}
        <rect x="8" y="8" width="22" height="28" rx="2" fill="#B45309" opacity="0.2" stroke="#B45309" strokeWidth="1" />
        <line x1="12" y1="16" x2="26" y2="16" stroke="#B45309" strokeWidth="1" />
        <line x1="12" y1="21" x2="24" y2="21" stroke="#B45309" strokeWidth="1" />
        <line x1="12" y1="26" x2="26" y2="26" stroke="#B45309" strokeWidth="1" />
        <text x="120" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350F">Parent Section</text>
        <text x="120" y="40" textAnchor="middle" fontSize="11" fill="#92400E">Full paragraph text</text>
      </g>

      <path d="M 130 347 L 130 362" fill="none" stroke="#B45309" strokeWidth="2" />
      <Arr x={130} y={362} deg={90} color="#B45309" />

      {/* SQLite DB */}
      <g transform="translate(28, 362)">
        <rect x="0" y="0" width="204" height="50" rx="8" fill="url(#gSql)" stroke="#B45309" strokeWidth="2" filter="url(#s2)" />
        <g transform="translate(10, 10)"><DbIcon color="#B45309" size={24} /></g>
        <text x="46" y="24" fontSize="13" fontWeight="700" fill="#78350F">SQLite</text>
        <text x="46" y="40" fontSize="11" fill="#92400E">meta_store.db</text>
      </g>

      {/* Right branch → Child Chunk */}
      <path d="M 260 282 L 385 282 L 385 297" fill="none" stroke="#1D4ED8" strokeWidth="2" />
      <Arr x={385} y={297} deg={90} color="#1D4ED8" />

      <g transform="translate(278, 297)">
        <rect x="0" y="0" width="208" height="50" rx="8" fill="url(#gLance)" stroke="#1D4ED8" strokeWidth="2" filter="url(#s1)" />
        {/* Stacked chunk icon */}
        <rect x="8" y="8" width="22" height="10" rx="2" fill="#1D4ED8" opacity="0.35" />
        <rect x="8" y="21" width="22" height="10" rx="2" fill="#1D4ED8" opacity="0.2" />
        <rect x="8" y="34" width="22" height="10" rx="2" fill="#1D4ED8" opacity="0.1" />
        <text x="122" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A5F">Child Chunk</text>
        <text x="122" y="40" textAnchor="middle" fontSize="11" fill="#1D4ED8">512 tokens</text>
      </g>

      <path d="M 385 347 L 385 362" fill="none" stroke="#1D4ED8" strokeWidth="2" />
      <Arr x={385} y={362} deg={90} color="#1D4ED8" />

      {/* Keyword Enrich */}
      <g transform="translate(278, 362)">
        <rect x="0" y="0" width="208" height="50" rx="8" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2" filter="url(#s1)" />
        {/* Brain/sparkle icon */}
        <circle cx="20" cy="18" r="10" fill="#6D28D9" opacity="0.15" />
        <text x="20" y="23" textAnchor="middle" fontSize="14" fill="#6D28D9">✦</text>
        <text x="122" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4C1D95">Keyword Enrich</text>
        <text x="122" y="40" textAnchor="middle" fontSize="11" fill="#6D28D9">Gemma-3 MapReduce</text>
      </g>

      <path d="M 385 412 L 385 427" fill="none" stroke="#1D4ED8" strokeWidth="2" />
      <Arr x={385} y={427} deg={90} color="#1D4ED8" />

      {/* Embed Vector */}
      <g transform="translate(278, 427)">
        <rect x="0" y="0" width="208" height="50" rx="8" fill="url(#gLance)" stroke="#1D4ED8" strokeWidth="2" filter="url(#s1)" />
        {/* Vector dots cluster icon */}
        <circle cx="14" cy="14" r="3.5" fill="#1D4ED8" opacity="0.7" />
        <circle cx="24" cy="10" r="3" fill="#1D4ED8" opacity="0.45" />
        <circle cx="10" cy="26" r="3" fill="#1D4ED8" opacity="0.55" />
        <circle cx="22" cy="28" r="2.5" fill="#1D4ED8" opacity="0.35" />
        <line x1="14" y1="14" x2="24" y2="10" stroke="#1D4ED8" strokeWidth="0.8" opacity="0.4" />
        <line x1="14" y1="14" x2="10" y2="26" stroke="#1D4ED8" strokeWidth="0.8" opacity="0.4" />
        <text x="122" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A5F">Embed Vector</text>
        <text x="122" y="40" textAnchor="middle" fontSize="11" fill="#1D4ED8">Nomic 768-dim</text>
      </g>

      <path d="M 385 477 L 385 492" fill="none" stroke="#1D4ED8" strokeWidth="2" />
      <Arr x={385} y={492} deg={90} color="#1D4ED8" />

      {/* LanceDB */}
      <g transform="translate(278, 492)">
        <rect x="0" y="0" width="208" height="50" rx="8" fill="url(#gLance)" stroke="#1D4ED8" strokeWidth="2" filter="url(#s2)" />
        <g transform="translate(10, 10)"><DbIcon color="#1D4ED8" size={24} /></g>
        <text x="46" y="24" fontSize="13" fontWeight="700" fill="#1E3A5F">LanceDB</text>
        <text x="46" y="40" fontSize="11" fill="#1D4ED8">vector store</text>
      </g>

      {/* ══════════ RETRIEVAL FLOW ══════════ */}
      {/* Starts at y=556, height=128 to contain all items */}
      <rect x="13" y="556" width="494" height="122" rx="10" fill="#F0FDF4" stroke="#047857" strokeWidth="1" opacity="0.3" />
      <rect x="13" y="556" width="7" height="122" rx="4" fill="#047857" opacity="0.8" />
      <text x="32" y="574" fontSize="13" fontWeight="700" fill="#065F46">RETRIEVAL FLOW</text>

      {/* Row 1: Query Vector → LanceDB Search */}
      <g transform="translate(32, 582)">
        <rect x="0" y="0" width="172" height="44" rx="8" fill="white" stroke="#1F2937" strokeWidth="2" filter="url(#s1)" />
        {/* Arrow icon inside box */}
        <path d="M10,22 L26,22" fill="none" stroke="#1F2937" strokeWidth="2" />
        <Arr x={26} y={22} deg={0} color="#1F2937" size={7} />
        <text x="100" y="19" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Query Vector</text>
        <text x="100" y="35" textAnchor="middle" fontSize="11" fill="#64748B">768-dim embedding</text>
      </g>

      <path d="M 207 604 L 245 604" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
      <Arr x={245} y={604} deg={0} color="#1D4ED8" />

      <g transform="translate(250, 582)">
        <rect x="0" y="0" width="243" height="44" rx="8" fill="url(#gLance)" stroke="#1D4ED8" strokeWidth="2" filter="url(#s1)" />
        <g transform="translate(6, 10)"><DbIcon color="#1D4ED8" size={18} /></g>
        <text x="135" y="19" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A5F">LanceDB Search</text>
        <text x="135" y="35" textAnchor="middle" fontSize="11" fill="#1D4ED8">filtered by analysis_id</text>
      </g>

      {/* Curved arrow: LanceDB Search → child_uuid — shallow arc, arrives straight down */}
      <path d="M 371 626 C 371 640, 80 626, 80 641" fill="none" stroke="#B91C1C" strokeWidth="2.5" />
      <Arr x={80} y={641} deg={150} color="#B91C1C" />

      {/* Row 2: child_uuid → SQLite Lookup → Full Context */}
      <g transform="translate(32, 645)">
        <rect x="0" y="0" width="98" height="32" rx="7" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="2.5" filter="url(#s2)" />
        {/* Key icon */}
        <circle cx="14" cy="12" r="5" fill="none" stroke="#B91C1C" strokeWidth="1.5" />
        <line x1="18" y1="16" x2="25" y2="23" stroke="#B91C1C" strokeWidth="1.5" />
        <text x="60" y="14" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7F1D1D">child_uuid</text>
        <text x="60" y="27" textAnchor="middle" fontSize="11" fill="#B91C1C">bridge key</text>
      </g>

      <path d="M 133 661 L 165 661" fill="none" stroke="#B45309" strokeWidth="2.5" />
      <Arr x={165} y={661} deg={0} color="#B45309" />

      <g transform="translate(170, 645)">
        <rect x="0" y="0" width="158" height="32" rx="7" fill="url(#gSql)" stroke="#B45309" strokeWidth="2" filter="url(#s1)" />
        <g transform="translate(6, 7)"><DbIcon color="#B45309" size={17} /></g>
        <text x="93" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350F">SQLite Lookup</text>
        <text x="93" y="27" textAnchor="middle" fontSize="11" fill="#92400E">parent_uuid → full text</text>
      </g>

      <path d="M 331 661 L 363 661" fill="none" stroke="#047857" strokeWidth="2.5" />
      <Arr x={363} y={661} deg={0} color="#047857" />

      <g transform="translate(368, 645)">
        <rect x="0" y="0" width="128" height="32" rx="7" fill="#ECFDF5" stroke="#047857" strokeWidth="2" filter="url(#s2)" />
        {/* Brain/LLM icon */}
        <circle cx="16" cy="16" r="8" fill="#047857" opacity="0.15" />
        <text x="16" y="20" textAnchor="middle" fontSize="10" fill="#047857">⚡</text>
        <text x="72" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">Full Context</text>
        <text x="72" y="27" textAnchor="middle" fontSize="11" fill="#047857">→ LLM</text>
      </g>
    </svg>
  );
};

export default StorageDiagram;
