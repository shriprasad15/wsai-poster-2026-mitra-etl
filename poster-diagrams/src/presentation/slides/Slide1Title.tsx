import { motion } from 'framer-motion';

const Slide1Title = () => (
  <div className="p-slide" style={{ textAlign: 'center' }}>
    <div className="p-glow p-glow-gold" />
    <div className="p-glow p-glow-blue" />

    <div className="p-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>

      {/* Animated hex logo */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, type: 'spring', stiffness: 120 }}
      >
        <motion.svg width="90" height="90" viewBox="0 0 100 100"
          animate={{ filter: ['drop-shadow(0 0 10px rgba(214,158,46,0.4))', 'drop-shadow(0 0 28px rgba(214,158,46,0.8))', 'drop-shadow(0 0 10px rgba(214,158,46,0.4))'] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
            fill="none" stroke="#D69E2E" strokeWidth="2.5" opacity="0.9" />
          <polygon points="50,18 80,34 80,66 50,82 20,66 20,34"
            fill="rgba(214,158,46,0.08)" stroke="#D69E2E" strokeWidth="1.2" opacity="0.5" />
          <text x="50" y="56" textAnchor="middle" fontSize="22" fontWeight="900"
            fill="#D69E2E" fontFamily="'Space Grotesk', sans-serif">M</text>
        </motion.svg>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        <h1 className="p-h1" style={{ maxWidth: '900px', textAlign: 'center' }}>
          MITRA
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: 'rgba(247,250,252,0.7)', marginTop: '0.5rem', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.01em' }}
        >
          An Agentic RAG Pipeline with Hierarchical Retrieval<br />
          for On-Premise Knowledge Access in Physics Collaborations
        </motion.p>
      </motion.div>

      {/* Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}
      >
        {['Single 16 GB GPU', 'No Internet Required', 'Privacy-Preserving', 'Open-Source Models'].map((b, i) => (
          <motion.span key={b} className="p-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.0 + i * 0.1, type: 'spring' }}
          >
            {b}
          </motion.span>
        ))}
      </motion.div>

      {/* Authors */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="p-card"
        style={{ padding: '16px 32px', display: 'inline-block' }}
      >
        <p style={{ fontSize: '0.92rem', color: 'rgba(247,250,252,0.75)', textAlign: 'center' }}>
          <strong style={{ color: '#fff' }}>S Shriprasad</strong>, Ananyaa S, Abhishikth Mallampalli, Patanjali SLPSK
        </p>
        <p style={{ fontSize: '0.72rem', color: 'rgba(247,250,252,0.4)', marginTop: '4px', textAlign: 'center', fontStyle: 'italic' }}>
          Wadhwani School of Data Science &amp; AI, IIT Madras &nbsp;·&nbsp; University of Wisconsin–Madison
        </p>
      </motion.div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div key={i}
          style={{
            position: 'absolute', width: '3px', height: '3px',
            background: i % 2 === 0 ? '#D69E2E' : '#90CDF4',
            borderRadius: '50%',
            left: `${12 + i * 14}%`, bottom: '18%',
            boxShadow: `0 0 8px ${i % 2 === 0 ? '#D69E2E' : '#90CDF4'}`,
          }}
          animate={{ y: [-15, -55, -15], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
        />
      ))}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 1.8 }}
        style={{ fontSize: '0.62rem', letterSpacing: '0.08em', color: 'rgba(247,250,252,0.5)', marginTop: '1rem' }}
      >
        WSAI Annual Research Showcase · May 2026
      </motion.p>
    </div>
  </div>
);

export default Slide1Title;
