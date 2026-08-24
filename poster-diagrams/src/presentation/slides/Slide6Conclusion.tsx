import { motion } from 'framer-motion';

const FUTURE = [
  { key: 'AI for Law',   val: 'Legal knowledge bases — case law, contracts, jurisdictional Q&A on-premise', color: '#90CDF4', icon: '⚖️' },
  { key: 'Open-Source',  val: 'July 2026: codebase, ingestion pipeline, and evaluation benchmarks', color: '#68D391', icon: '🚀' },
  { key: 'Priv. & Sec.', val: 'Prompt injection, retrieval poisoning, and membership inference attacks in RAG', color: '#FC8181', icon: '🔐' },
  { key: 'Multimodal',   val: 'Extend retrieval to figures, plots, and tables via vision-language models', color: '#D6BCFA', icon: '🖼️' },
];

const Slide6Conclusion = () => (
  <div className="p-slide" style={{ textAlign: 'center' }}>
    <div className="p-glow p-glow-gold" />
    <div className="p-glow p-glow-blue" />
    <div className="p-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.4rem' }}>

      <motion.h2 className="p-h2"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Conclusion &amp; Future Work
      </motion.h2>

      {/* Summary callout */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="p-card"
        style={{ padding: '20px 36px', display: 'inline-block' }}
      >
        <p style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.15rem)', color: 'rgba(247,250,252,0.85)' }}>
          <strong style={{ color: '#D69E2E' }}>MITRA</strong> delivers cited, natural-language answers over{' '}
          <strong style={{ color: '#fff' }}>physics documentation</strong> — on a single 16 GB GPU,
          fully <strong style={{ color: '#68D391' }}>on-premise</strong>, with no internet required.
        </p>
      </motion.div>

      {/* Future work items */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', width: '100%', maxWidth: '780px' }}>
        <motion.h3 className="p-h3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          Future Directions
        </motion.h3>
        {FUTURE.map((f, i) => (
          <motion.div key={f.key}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.14, duration: 0.42 }}
            className="p-card-solid"
            style={{
              display: 'flex', alignItems: 'center', gap: '14px',
              padding: '14px 22px', width: '100%', borderLeft: `3px solid ${f.color}`,
            }}
          >
            <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{f.icon}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: f.color, marginBottom: 2 }}>{f.key}</div>
              <div className="p-small">{f.val}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Thank you */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6, type: 'spring' }}
        style={{ marginTop: '0.5rem' }}
      >
        <motion.svg width="56" height="56" viewBox="0 0 100 100"
          animate={{ filter: ['drop-shadow(0 0 10px rgba(214,158,46,0.4))', 'drop-shadow(0 0 28px rgba(214,158,46,0.8))', 'drop-shadow(0 0 10px rgba(214,158,46,0.4))'] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          style={{ marginBottom: 8 }}
        >
          <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" fill="none" stroke="#D69E2E" strokeWidth="2.5" opacity="0.9" />
          <text x="50" y="58" textAnchor="middle" fontSize="28" fontWeight="900" fill="#D69E2E" fontFamily="'Space Grotesk', sans-serif">M</text>
        </motion.svg>

        <motion.h1
          className="p-h1"
          animate={{ filter: ['drop-shadow(0 0 12px rgba(214,158,46,0.3))', 'drop-shadow(0 0 32px rgba(214,158,46,0.6))', 'drop-shadow(0 0 12px rgba(214,158,46,0.3))'] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
        >
          Thank You!
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 1.6 }}
          style={{ fontSize: '0.68rem', color: 'rgba(247,250,252,0.5)', marginTop: '6px', letterSpacing: '0.06em' }}
        >
          da25e054@smail.iitm.ac.in · WSAI Annual Research Showcase 2026, IIT Madras
        </motion.p>
      </motion.div>

    </div>
  </div>
);

export default Slide6Conclusion;
