import React from 'react';

const UserAvatar = ({ color = '#2D3748', size = 32 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="23" fill={`${color}18`} stroke={color} strokeWidth="1.8" />
    <circle cx="24" cy="17" r="9" fill={color} />
    <path d="M8,42 Q8,30 24,30 Q40,30 40,42" fill={color} opacity={0.75} />
  </svg>
);

const ComputerIcon = ({ color = '#065F46', size = 22 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28">
    <rect x="2" y="3" width="24" height="16" rx="2" fill={`${color}18`} stroke={color} strokeWidth="1.5" />
    <rect x="5" y="5" width="18" height="10" rx="1" fill={`${color}12`} />
    <line x1="14" y1="19" x2="14" y2="23" stroke={color} strokeWidth="1.5" />
    <rect x="8" y="23" width="12" height="2.5" rx="1" fill="none" stroke={color} strokeWidth="1.2" />
  </svg>
);

const Arr = ({ x, y, deg, color, size = 10, sw = 2.2 }: { x: number; y: number; deg: number; color: string; size?: number; sw?: number }) => {
  const s = size;
  const h = size * 0.55;
  return (
    <path d={`M${-s},${-h} L0,0 L${-s},${h}`} fill="none" stroke={color} strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x},${y}) rotate(${deg})`} />
  );
};

const OverviewDiagram = () => {
  return (
    <svg viewBox="0 0 537 610" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <defs>
        <filter id="sh" x="-3%" y="-3%" width="106%" height="112%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.08" />
        </filter>
        <filter id="shH" x="-3%" y="-3%" width="108%" height="116%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000" floodOpacity="0.14" />
        </filter>
        <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#374151" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
      </defs>

      {/* ── TITLE ── */}
      <text x="260" y="22" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1A202C">Physics Organisation Structures (Case Study)</text>
      <text x="260" y="38" textAnchor="middle" fontSize="11" fill="#64748B">CMS Experiment — 4,000+ scientists, 200+ working groups</text>

      {/* ══ LHC BOX ══ */}
      <g transform="translate(150, 48)">
        <rect x="0" y="0" width="220" height="36" rx="10" fill="#F1F5F9" stroke="#475569" strokeWidth="2" filter="url(#sh)" />
        <circle cx="22" cy="18" r="7" fill="none" stroke="#475569" strokeWidth="1.5" />
        <circle cx="30" cy="18" r="7" fill="none" stroke="#475569" strokeWidth="1.5" />
        <line x1="26" y1="10" x2="26" y2="13" stroke="#475569" strokeWidth="1.2" />
        <line x1="26" y1="23" x2="26" y2="26" stroke="#475569" strokeWidth="1.2" />
        <line x1="18" y1="18" x2="21" y2="18" stroke="#475569" strokeWidth="1.2" />
        <line x1="31" y1="18" x2="34" y2="18" stroke="#475569" strokeWidth="1.2" />
        <text x="135" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A202C">Large Hadron Collider (LHC)</text>
        {/* <text x="140" y="29" textAnchor="middle" fontSize="9" fill="#64748B">~600 TB/day raw collision data</text> */}
      </g>

      {/* LHC → Raw Data box */}
      <path d="M 260 84 L 260 97" fill="none" stroke="#475569" strokeWidth="2" />
      <Arr x={260} y={97} deg={90} color="#475569" size={8} sw={2} />

      {/* ══ RAW DATA BOX ══ */}
      <g transform="translate(145, 102)">
        <rect x="0" y="0" width="230" height="28" rx="8" fill="#FEF9EC" stroke="#B45309" strokeWidth="1.8" filter="url(#sh)" />
        <text x="115" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350F">Raw Data (Shifters) [10+ years]</text>
      </g>

      {/* Raw Data box → Shifter outer box */}
      <path d="M 260 130 L 260 143" fill="none" stroke="#B45309" strokeWidth="2" />
      <Arr x={260} y={143} deg={90} color="#B45309" size={8} sw={2} />

      {/* ══ SHIFTER OUTER CONTAINER ══ */}
      <rect x="10" y="148" width="500" height="78" rx="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.8" filter="url(#sh)" />
      <text x="260" y="163" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F">Shifter Groups</text>

      {/* Shifter Group 1 */}
      <g transform="translate(18, 168)">
        <rect x="0" y="0" width="148" height="52" rx="7" fill="white" stroke="#D69E2E" strokeWidth="1.2" />
        <g transform="translate(6,8)"><UserAvatar color="#B45309" size={28} /></g>
        <g transform="translate(34,8)"><UserAvatar color="#B45309" size={28} /></g>
        <text x="98" y="19" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F">Shifter Group 1</text>
        <text x="98" y="32" textAnchor="middle" fontSize="8" fill="#92400E">CMS Detector Ops</text>
        <rect x="58" y="39" width="78" height="11" rx="3" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="0.7" />
        <text x="97" y="48" textAnchor="middle" fontSize="7" fill="#92400E">HTML · PDF · Logs</text>
      </g>

      {/* Shifter Group 2 */}
      <g transform="translate(186, 168)">
        <rect x="0" y="0" width="148" height="52" rx="7" fill="white" stroke="#D69E2E" strokeWidth="1.2" />
        <g transform="translate(6,8)"><UserAvatar color="#B45309" size={28} /></g>
        <g transform="translate(34,8)"><UserAvatar color="#B45309" size={28} /></g>
        <text x="98" y="19" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F">Shifter Group 2</text>
        <text x="98" y="32" textAnchor="middle" fontSize="8" fill="#92400E">DQM Monitoring</text>
        <rect x="58" y="39" width="78" height="11" rx="3" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="0.7" />
        <text x="97" y="48" textAnchor="middle" fontSize="7" fill="#92400E">HTML · PDF · Logs</text>
      </g>

      {/* Shifter Group 3 */}
      <g transform="translate(354, 168)">
        <rect x="0" y="0" width="148" height="52" rx="7" fill="white" stroke="#D69E2E" strokeWidth="1.2" />
        <g transform="translate(6,8)"><UserAvatar color="#B45309" size={28} /></g>
        <g transform="translate(34,8)"><UserAvatar color="#B45309" size={28} /></g>
        <text x="98" y="19" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F">Shifter Group 3</text>
        <text x="98" y="32" textAnchor="middle" fontSize="8" fill="#92400E">On-Call Operations</text>
        <rect x="58" y="39" width="78" height="11" rx="3" fill="#FEF3C7" stroke="#D69E2E" strokeWidth="0.7" />
        <text x="97" y="48" textAnchor="middle" fontSize="7" fill="#92400E">HTML · PDF · Logs</text>
      </g>

      {/* ══ SPLIT FROM MIDDLE SHIFTER GROUP 2 ══ */}
      {/* Down from Shifter Group 2 center (260, 226) */}
      <path d="M 260 226 L 260 242" fill="none" stroke="#374151" strokeWidth="2" />
      <circle cx="260" cy="242" r="4" fill="#374151" />
      {/* Left to Analysis 1 */}
      <path d="M 260 242 C 260 258, 100 258, 100 272" fill="none" stroke="#1D4ED8" strokeWidth="2" />
      <Arr x={100} y={272} deg={138} color="#1D4ED8" size={8} sw={2} />
      {/* Right to Analysis 2 */}
      <path d="M 260 242 C 260 258, 390 258, 390 272" fill="none" stroke="#047857" strokeWidth="2" />
      <Arr x={390} y={272} deg={42} color="#047857" size={8} sw={2} />

      {/* ══ ANALYSIS 1 BOX ══ */}
      <g transform="translate(20, 272)">
        <rect x="0" y="0" width="170" height="95" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" filter="url(#sh)" />
        <text x="85" y="16" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1E3A5F">Analysis 1 (A1)</text>
        {/* Two physicist avatars */}
        <g transform="translate(12, 22)"><UserAvatar color="#1D4ED8" size={32} /></g>
        <g transform="translate(116, 22)"><UserAvatar color="#1D4ED8" size={32} /></g>
        <text x="28" y="70" textAnchor="middle" fontSize="8" fill="#374151">Physicist A</text>
        <text x="132" y="70" textAnchor="middle" fontSize="8" fill="#374151">Physicist B</text>
        {/* Two-way discussion forum arrow */}
        <path d="M 48 40 L 113 40" fill="none" stroke="#1D4ED8" strokeWidth="1.5" />
        <Arr x={113} y={40} deg={0} color="#1D4ED8" size={7} sw={1.8} />
        <Arr x={48} y={40} deg={180} color="#1D4ED8" size={7} sw={1.8} />
        {/* Label */}
        {/* <rect x="50" y="44" width="75" height="12" rx="4" fill="#DBEAFE" /> */}
        <text x="80" y="54" textAnchor="middle" fontSize="6" fontWeight="600" fill="#1D4ED8">💬 Discussion Forum</text>
        <text x="85" y="82" textAnchor="middle" fontSize="8" fill="#1D4ED8" fontStyle="italic">Physics Analysis Notes</text>
      </g>

      {/* ══ ANALYSIS 2 BOX ══ */}
      <g transform="translate(310, 272)">
        <rect x="0" y="0" width="190" height="95" rx="10" fill="#ECFDF5" stroke="#047857" strokeWidth="2" filter="url(#sh)" />
        <text x="95" y="16" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065F46">Analysis 2 (A2)</text>
        {/* Computer + Avatar left */}
        <g transform="translate(8, 22)"><ComputerIcon color="#047857" size={22} /></g>
        <g transform="translate(5, 44)"><UserAvatar color="#047857" size={22} /></g>
        {/* Computer + Avatar right */}
        <g transform="translate(155, 22)"><ComputerIcon color="#047857" size={22} /></g>
        <g transform="translate(158, 44)"><UserAvatar color="#047857" size={22} /></g>
        {/* Email envelope — big, centered */}
        <rect x="68" y="26" width="52" height="36" rx="3" fill="#D1FAE5" stroke="#047857" strokeWidth="1.5" />
        <path d="M68,26 L94,50 L120,26" fill="none" stroke="#047857" strokeWidth="1.5" />
        {/* Two-way email arrows */}
        <path d="M 32 38 L 65 38" fill="none" stroke="#047857" strokeWidth="1.5" />
        <Arr x={65} y={38} deg={0} color="#047857" size={7} sw={1.8} />
        <Arr x={32} y={38} deg={180} color="#047857" size={7} sw={1.8} />
        <path d="M 123 38 L 153 38" fill="none" stroke="#047857" strokeWidth="1.5" />
        <Arr x={153} y={38} deg={0} color="#047857" size={7} sw={1.8} />
        <Arr x={123} y={38} deg={180} color="#047857" size={7} sw={1.8} />
        <text x="95" y="74" textAnchor="middle" fontSize="9" fontWeight="600" fill="#065F46">📧 Email Communication</text>
        <text x="95" y="85" textAnchor="middle" fontSize="7" fill="#065F46" fontStyle="italic">Analysis Results</text>
      </g>

      {/* ══ DASHED SEPARATOR ══ */}
      <line x1="15" y1="385" x2="505" y2="385" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="7,4" />
      {/* <text x="260" y="398" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1A202C">System Overview  How MITRA Helps</text> */}

      {/* ══ DATA COLLECTION BOX (feeds into MITRA) ══ */}
      {/* 3 arrows converging into a common "Data" box */}
      {/* Arrow: Shifter data from left org */}
      <path d="M 260 245 L 260 410" fill="none" stroke="#B45309" strokeWidth="1.8" strokeDasharray="4,2" />
      <Arr x={260} y={400} deg={90} color="#B45309" size={7} sw={1.8} />
      {/* Arrow: A1 data from center-left */}
      <path d="M 100 370 L 200 420 L 185 420" fill="none" stroke="#1D4ED8" strokeWidth="1.8" strokeDasharray="4,2" />
      <Arr x={186} y={414} deg={39} color="#1D4ED8" size={7} sw={1.8} />
      {/* Arrow: A2 data from right */}
      <path d="M 410 367 L 280 430" fill="none" stroke="#047857" strokeWidth="1.8" strokeDasharray="4,2" />
      <Arr x={318} y={412} deg={146} color="#047857" size={7} sw={1.8} />

      {/* Data ingestion sub-box */}
      <g transform="translate(188, 402)">
        <rect x="0" y="0" width="128" height="40" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" filter="url(#sh)" />
        <rect x="4" y="6" width="36" height="28" rx="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="1" />
        <text x="22" y="16" textAnchor="middle" fontSize="7" fontWeight="700" fill="#78350F">Shifter</text>
        <text x="22" y="26" textAnchor="middle" fontSize="6" fill="#92400E">Data</text>
        <rect x="46" y="6" width="36" height="28" rx="4" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1" />
        <text x="64" y="16" textAnchor="middle" fontSize="7" fontWeight="700" fill="#1E3A5F">A1</text>
        <text x="64" y="26" textAnchor="middle" fontSize="6" fill="#1D4ED8">Data</text>
        <rect x="88" y="6" width="36" height="28" rx="4" fill="#ECFDF5" stroke="#047857" strokeWidth="1" />
        <text x="106" y="16" textAnchor="middle" fontSize="7" fontWeight="700" fill="#065F46">A2</text>
        <text x="106" y="26" textAnchor="middle" fontSize="6" fill="#047857">Data</text>
      </g>

      {/* Single arrow from data box down to MITRA top */}
      <path d="M 252 442 L 252 472" fill="none" stroke="#374151" strokeWidth="2.5" />
      <Arr x={252} y={472} deg={90} color="#374151" size={10} sw={2.5} />
      <text x="258" y="460" fontSize="9" fill="#374151" fontWeight="600">Indexed Data</text>

      {/* ══ RESEARCHER BOX (left of MITRA) ══ */}
      <g transform="translate(12, 500)">
        <rect x="-10" y="0" width="145" height="65" rx="10" fill="white" stroke="#E2E8F0" strokeWidth="1.5" filter="url(#sh)" />
        <g transform="translate(-5, 10)"><UserAvatar color="#2D3748" size={36} /></g>
        <text x="75" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1A202C">Researcher</text>
        <rect x="40" y="30" width="86" height="28" rx="5" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="1" />
        <text x="75" y="43" textAnchor="middle" fontSize="8" fill="#1A202C" fontStyle="italic">"What is Z' boson</text>
        <text x="80" y="53" textAnchor="middle" fontSize="8" fill="#1A202C" fontStyle="italic">mass?" (Summary)</text>
      </g>

      {/* Query arrow → MITRA left side */}
      <path d="M 150 540 L 175 540" fill="none" stroke="#374151" strokeWidth="2.5" />
      <Arr x={178} y={540} deg={0} color="#374151" size={10} sw={2.5} />
      <text x="162" y="526" textAnchor="middle" fontSize="9" fontWeight="700" fill="#374151">Query</text>

      {/* ══ MITRA BOX ══ */}
      <g transform="translate(186, 478)">
        <rect x="-5" y="0" width="160" height="130" rx="12" fill="url(#mg)" stroke="#111827" strokeWidth="1.5" filter="url(#shH)" />
        {/* <rect x="0" y="0" width="" height="4" rx="2" fill="#D69E2E" /> */}
        <g transform="translate(10, 10)">
          <polygon points="10,1 18,1 23,10 18,19 10,19 5,10" fill="#D69E2E" opacity="0.2" stroke="#D69E2E" strokeWidth="1.3" />
          <circle cx="10" cy="6" r="1.5" fill="#D69E2E" opacity="0.7" />
          <circle cx="16" cy="6" r="1.5" fill="#D69E2E" opacity="0.7" />
          <circle cx="13" cy="13" r="2" fill="#D69E2E" />
        </g>
        <text x="40" y="22" fontSize="17" fontWeight="800" fill="#FFF">MITRA</text>
        <text x="40" y="34" fontSize="7.5" fontWeight="700" fill="#D69E2E" letterSpacing="1">AGENTIC RAG</text>
        <text x="74" y="50" textAnchor="middle" fontSize="9" fill="#9CA3AF">Retrieval · Reranking</text>
        <text x="74" y="62" textAnchor="middle" fontSize="9" fill="#9CA3AF">Synthesis · On-Premise</text>
        <g transform="translate(8, 70)">
          <rect x="0" y="0" width="62" height="20" rx="4" fill="#1F2937" stroke="#D69E2E" strokeWidth="1" />
          <polygon points="6,10 10,7 10,13" fill="#D69E2E" opacity="0.85" />
          <text x="38" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FCD34D">Router</text>
          <rect x="70" y="0" width="68" height="20" rx="4" fill="#1F2937" stroke="#3B82F6" strokeWidth="1" />
          <circle cx="78" cy="9" r="3" fill="none" stroke="#93C5FD" strokeWidth="1.2" />
          <line x1="80" y1="11" x2="82" y2="13" stroke="#93C5FD" strokeWidth="1.2" />
          <text x="108" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="#93C5FD">Retriever</text>
          <rect x="0" y="26" width="62" height="20" rx="4" fill="#1F2937" stroke="#D69E2E" strokeWidth="1" />
          <text x="31" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FCD34D">Grader</text>
          <rect x="70" y="26" width="68" height="20" rx="4" fill="#1F2937" stroke="#059669" strokeWidth="1" />
          <text x="108" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#6EE7B7">Synthesizer</text>
        </g>
        <rect x="8" y="118" width="132" height="7" rx="3" fill="#111827" />
        <text x="74" y="124" textAnchor="middle" fontSize="6.5" fill="#FCD34D" fontFamily="monospace">LangGraph · LanceDB · Gemma-3</text>
      </g>

      {/* Answer arrow → Response box (right of MITRA) */}
      <path d="M 350 543 L 380 543" fill="none" stroke="#047857" strokeWidth="2.5" />
      <Arr x={380} y={543} deg={0} color="#047857" size={10} sw={2.5} />
      <text x="365" y="530" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857">Answer</text>

      {/* ══ RESPONSE BOX (right of MITRA) ══ */}
      <g transform="translate(392, 510)">
        <rect x="0" y="0" width="142" height="65" rx="10" fill="#ECFDF5" stroke="#047857" strokeWidth="1.8" filter="url(#sh)" />
        <text x="71" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">Cited Answer</text>
        <rect x="6" y="20" width="130" height="38" rx="5" fill="white" stroke="#BBF7D0" strokeWidth="1" />
        <text x="71" y="33" textAnchor="middle" fontSize="8" fill="#1A202C" fontStyle="italic">"Z' boson mass is</text>
        <text x="71" y="44" textAnchor="middle" fontSize="8" fill="#1A202C" fontStyle="italic">0.3–3 GeV (GeV scale)"</text>
        <text x="71" y="54" textAnchor="middle" fontSize="7" fill="#047857">[analysis_1/main.md §Intro]</text>
      </g>
    </svg>
  );
};

export default OverviewDiagram;
