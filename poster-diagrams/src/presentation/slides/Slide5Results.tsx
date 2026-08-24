import { motion } from 'framer-motion';

const ANALYSIS = [
  {
    type: 'Summary', cls: 'summary', color: '#68D391',
    q: "What is the mass of Z'?",
    a: "Z' boson mass ranges 0.3–3 GeV. Upper bound avoids the charm threshold, above which jet multiplicity negates the narrow-jet signature.",
    cite: '[html_source.md, analysis_1/main.md]',
  },
  {
    type: 'Discovery', cls: 'discovery', color: '#90CDF4',
    q: 'Strategy to deal with the HEM issue?',
    a: 'Apply (1) electron veto in HEM η–ϕ region, and (2) reject events with −1.62 < ϕ(p_T^miss) < −0.62 if p_T^miss < 470 GeV. Reject monojet events with jet p_T > 30 GeV in HEM.',
    cite: '[analysis_2/main.md]',
  },
  {
    type: 'Cross-Analysis', cls: 'cross', color: '#D69E2E',
    q: "Monojet vs Z' analysis: which has higher MET?",
    a: 'Both require p_T^miss > 250 GeV baseline. Monojet has harder effective cutoff (up to 470 GeV) in HEM-affected ϕ region of 2018 data.',
    cite: '[analysis_1, analysis_2/main.md]',
  },
];

const SHIFTER = [
  {
    type: 'Discovery', cls: 'discovery', color: '#90CDF4',
    q: 'What is a CaloL1 link mask?',
    a: 'A link mask suppresses problematic CaloL1 input links. ECAL tower (19,68) and HCAL H[09-12],51 are masked. Generate via maskTool create --linkmask E10,10 H-20,20.',
    cite: '[CaloL1OnlineSoftware.md]',
  },
  {
    type: 'Cross-Analysis', cls: 'cross', color: '#D69E2E',
    q: 'Run settings vs configuration settings in CaloL1?',
    a: 'Run settings (LINK_MASKS, TOWER_MASKS, TMT_CYCLE) change run-to-run. Config keys (ALGO, HW, INFRA) set physics algorithms and hardware — stable over longer periods.',
    cite: '[CaloL1OnlineSoftware.md]',
  },
];

const ResultBox = ({ r, i, baseDelay }: { r: typeof ANALYSIS[0]; i: number; baseDelay: number }) => (
  <motion.div
    key={r.type + i}
    className={`p-result ${r.cls}`}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: baseDelay + i * 0.13, duration: 0.42 }}
  >
    <div style={{ fontSize: '0.58rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: r.color, marginBottom: 4 }}>{r.type}</div>
    <div style={{ fontSize: '0.78rem', color: 'rgba(247,250,252,0.9)', fontStyle: 'italic', marginBottom: 3 }}>Q: {r.q}</div>
    <div style={{ fontSize: '0.72rem', color: 'rgba(247,250,252,0.62)', lineHeight: 1.45 }}>A: {r.a}</div>
    <div style={{ fontSize: '0.6rem', color: r.color, opacity: 0.7, marginTop: 3 }}>{r.cite}</div>
  </motion.div>
);

const Slide5Results = () => (
  <div className="p-slide" style={{ paddingTop: 'clamp(48px,6vh,72px)' }}>
    <div className="p-glow p-glow-green" />
    <div className="p-glow p-glow-blue" />
    <div className="p-content" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

      <motion.h2 className="p-h2"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        Results — Sample MITRA Responses
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-card"
        style={{ padding: '12px 20px' }}
      >
        <p className="p-body">
          Real CMS documents — analysis notes, detector shift guides, DQM monitoring.
          All responses are <strong style={{ color: '#68D391' }}>cited</strong> with source document references inline.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* Analysis Queries */}
        <motion.div className="p-card-solid" style={{ padding: '16px' }}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="p-section-label" style={{ marginBottom: 12, color: '#68D391' }}>Analysis Queries</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ANALYSIS.map((r, i) => <ResultBox key={i} r={r} i={i} baseDelay={0.4} />)}
          </div>
        </motion.div>

        {/* Shifter Queries + pipeline diagram */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <motion.div className="p-card-solid" style={{ padding: '16px' }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <p className="p-section-label" style={{ marginBottom: 12, color: '#90CDF4' }}>Shifter Queries</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {SHIFTER.map((r, i) => <ResultBox key={i} r={r} i={i} baseDelay={0.7} />)}
            </div>
          </motion.div>

          {/* Stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}
          >
            {[
              { val: '~4K', label: 'Scientists', color: '#D69E2E' },
              { val: '200+', label: 'Working Groups', color: '#90CDF4' },
              { val: '16 GB', label: 'Single GPU', color: '#68D391' },
            ].map((s, i) => (
              <motion.div key={s.label}
                className="p-card"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1, type: 'spring' }}
                style={{ padding: '14px', textAlign: 'center', borderColor: `${s.color}30` }}
              >
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.8rem', fontWeight: 800, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: '0.65rem', color: 'rgba(247,250,252,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 2 }}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  </div>
);

export default Slide5Results;
