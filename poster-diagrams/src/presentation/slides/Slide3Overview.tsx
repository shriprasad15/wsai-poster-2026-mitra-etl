import { motion } from 'framer-motion';
import OverviewDiagram from '../../diagrams/OverviewDiagram';

const Slide3Overview = () => (
  <div className="p-slide">
    <div className="p-glow p-glow-gold" />
    <div className="p-glow p-glow-blue" />
    <div className="p-content" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', justifyContent: 'center' }}>

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}
      >
        <h2 className="p-h2">System Overview</h2>
        <span className="p-small" style={{ color: 'rgba(247,250,252,0.45)' }}>How MITRA works end-to-end</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="p-card"
        style={{ padding: '16px', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', maxHeight: 'calc(100vh - 200px)' }}
      >
        <div style={{ width: '100%', maxHeight: '100%', overflow: 'hidden' }}>
          <OverviewDiagram />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
      >
        {[
          { label: 'CMS ~4,000 scientists', color: '#D69E2E' },
          { label: '200+ Working Groups', color: '#90CDF4' },
          { label: 'LangGraph Orchestration', color: '#68D391' },
          { label: 'LanceDB Vector Store', color: '#D6BCFA' },
        ].map((b, i) => (
          <motion.span key={b.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.08, type: 'spring' }}
            className="p-badge" style={{ borderColor: `${b.color}50`, color: b.color, background: `${b.color}10` }}
          >
            {b.label}
          </motion.span>
        ))}
      </motion.div>

    </div>
  </div>
);

export default Slide3Overview;
